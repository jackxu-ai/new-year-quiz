-- CloudBase PostgreSQL. Use the management console for private score access.
begin;
create table if not exists public.quiz2027_scores (
  participant_id uuid primary key,
  name text not null check (char_length(name) between 1 and 16),
  avatar text,
  registered_at timestamptz not null default now(),
  submitted_at timestamptz,
  correct smallint check (correct between 0 and 20),
  bonus smallint check (bonus in (0,5)),
  score smallint check (score between 0 and 105),
  award text,
  imported boolean not null default false
);
create unique index if not exists quiz2027_names on public.quiz2027_scores (lower(name));
alter table public.quiz2027_scores enable row level security;
revoke all on public.quiz2027_scores from public, anon, authenticated;

create or replace function public.quiz2027_call(operation text, payload jsonb)
returns jsonb
language plpgsql security definer set search_path=pg_catalog,pg_temp
as $quiz$
declare
  pid uuid;
  label text;
  photo text;
  picks text;
  item public.quiz2027_scores%rowtype;
  regular_count integer;
  extra integer;
  points integer;
  correct_key constant text := 'ABBBCCBDDADDBCCDCBCAD';
begin
  if operation='leaderboard' then
    return jsonb_build_object(
      'total',(select count(*) from public.quiz2027_scores),
      'entries',coalesce((select jsonb_agg(jsonb_build_object(
        'name',x.name,'score',x.score,'correct',x.correct,'bonus',x.bonus,'rank',x.place,'avatar',x.avatar
      ) order by x.score desc, x.submitted_at, x.name)
      from (select name,score,correct,bonus,avatar,submitted_at,rank() over (order by score desc) as place
        from public.quiz2027_scores where submitted_at is not null) x), '[]'::jsonb));
  end if;
  if jsonb_typeof(payload) is distinct from 'object' or octet_length(payload::text)>12500
    or coalesce(payload->>'participantId','') !~* '^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$' then
    return jsonb_build_object('error','登记信息无效，请重新登记。');
  end if;
  pid:=(payload->>'participantId')::uuid;
  label:=btrim(regexp_replace(normalize(payload->>'name',NFKC),'[[:space:]]+',' ','g'));
  if jsonb_typeof(payload->'name') is distinct from 'string' or char_length(label) not between 1 and 16
    or label ~ '[[:cntrl:]]' then
    return jsonb_build_object('error','请输入 1 至 16 个字符的姓名。');
  end if;
  if operation='register' then
    photo:=payload->>'avatar';
    if photo is not null and (length(photo)>10000 or photo !~ '^data:image/jpeg;base64,/9j/[a-zA-Z0-9+/]+=*$') then
      return jsonb_build_object('error','头像格式有误，请重新选择。');
    end if;
    insert into public.quiz2027_scores(participant_id,name,avatar) values(pid,label,photo) on conflict do nothing;
    if not exists(select 1 from public.quiz2027_scores where participant_id=pid and name=label) then
      return jsonb_build_object('error','该姓名已登记，请使用原设备继续，或换一个不重名的昵称。');
    end if;
    return jsonb_build_object('name',label);
  end if;
  if operation='submit' then
    picks:=payload->>'choices';
    if picks is null or picks !~ '^[A-D]{20}[A-D-]$' then
      return jsonb_build_object('error','正题尚未答完，请检查答题卡。');
    end if;
    select * into item from public.quiz2027_scores where participant_id=pid and name=label for update;
    if not found then
      return jsonb_build_object('error','没有找到登记信息，请保留本机答卷并重新登记。','code','unregistered');
    end if;
    if item.submitted_at is not null then
      return jsonb_build_object('score',item.score,'existing',true);
    end if;
    select count(*) into regular_count from generate_series(1,20) n where substr(picks,n,1)=substr(correct_key,n,1);
    extra:=case when right(picks,1)=right(correct_key,1) then 5 else 0 end;
    points:=regular_count*5+extra;
    update public.quiz2027_scores set submitted_at=now(),correct=regular_count,bonus=extra,score=points,
      award=case when points>=85 then '一等奖' when points>=60 then '二等奖' else '三等奖' end
      where participant_id=pid;
    return jsonb_build_object('score',points);
  end if;
  return jsonb_build_object('error','不支持的操作。');
end;
$quiz$;
revoke all on function public.quiz2027_call(text,jsonb) from public;
grant execute on function public.quiz2027_call(text,jsonb) to anon,authenticated;
notify pgrst,'reload schema';
commit;
