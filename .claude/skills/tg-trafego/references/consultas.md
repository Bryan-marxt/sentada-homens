# Consultas prontas (Supabase `ahliaembcalfrpmauwpk`)

Dono: `26e09d73-5c69-4cc9-84bf-2af95633f073`. Datas em America/Sao_Paulo; "ontem" = `(now() at time zone 'America/Sao_Paulo')::date - 1`.

## Fichas
```sql
select id, codigo, nome, dashboard_id, padrao_campanha, cpa_alvo, roi_alvo, roi_validado, roi_descarte,
       gasto_min_veredito, dias_teste, teto_gasto_dia, max_variacao_pct, autonomia, canal_relatorio,
       destino_relatorio, regra_id, confirmado, campanhas_sincronizadas->>'quantas' as campanhas_na_regra
from trafego_produtos where user_id = '26e09d73-5c69-4cc9-84bf-2af95633f073' and ativo order by codigo;
```

## Produto por dia (dinheiro oficial do dashboard + parte do produto)
```sql
select * from trafego_dias('<produto_id>', current_date - 7, current_date - 1);
```

## Campanhas e anúncios do produto
```sql
select * from trafego_campanhas('<produto_id>', current_date - 3, current_date - 1);  -- 3 dias
select * from trafego_campanhas('<produto_id>', current_date - 1, current_date - 1);  -- ontem
select * from trafego_anuncios('<produto_id>', current_date - 7, current_date - 1) limit 30;
```
`orcamento_dia` e `status` vêm do snapshot e NÃO são confiáveis para decidir: em 23/12 o snapshot dizia R$ 500 numa
campanha com US$ 35,34 na Meta, e R$ 130 em campanhas de US$ 16,79. Antes de sugerir orçamento ou religar, leia o
`daily_budget`, o `status` e o `effective_status` na Meta (`ads_get_ad_entities`, nível campaign, `object_ids`).

## Funil da VSL por anúncio (VTurb × Meta)
```sql
select ad_nome, sum(gasto) gasto, sum(plays_unicos) plays, round(avg(play_rate),1) play_rate,
       round(avg(pitch_rate),1) pitch_rate, sum(compras) compras
from vturb_x_meta where owner_id = '26e09d73-5c69-4cc9-84bf-2af95633f073' and dia >= current_date - 7
group by 1 having sum(gasto) > 50 order by 2 desc limit 20;
```

## Hoje, parcial (só para alerta)
```sql
select campaign_id, campaign_name, sum(spend) gasto, sum(purchases) compras_pixel
from meta_ads_daily where date = (now() at time zone 'America/Sao_Paulo')::date
group by 1,2 having sum(spend) > 0 order by 3 desc;
```

## O que a regra fez (rodada noite)
```sql
select decision, count(*), count(*) filter (where reasoning ilike '%piorou a hora%') guard
from smart_rule_logs where rule_id = '<regra_id>' and created_at >= (now() at time zone 'America/Sao_Paulo')::date
group by 1;
select name, is_active, simulation_mode, target_roi, cpa_target, budget_floor, budget_ceiling,
       max_increase_pct_per_run, max_decrease_pct_per_run, cooldown_minutes, pause_enabled, pause_if_roi_below,
       array_length(campaign_ids,1) campanhas
from smart_automation_rules where id = '<regra_id>';
```

## Mudanças de orçamento recentes (trava dos 90 min / 3 h)
```sql
select campaign_id, source, old_budget, new_budget, changed_at from budget_changes
where user_id = '26e09d73-5c69-4cc9-84bf-2af95633f073' and changed_at > now() - interval '6 hours'
order by changed_at desc;
```

## Vigia, gatilhos e testes
```sql
select tipo, gravidade, titulo, detalhe, vezes from trafego_padroes
where user_id = '26e09d73-5c69-4cc9-84bf-2af95633f073' and estado = 'aberto';
select tipo, alvo_tipo, alvo_id, detalhe, created_at from agente_gatilhos
where user_id = '26e09d73-5c69-4cc9-84bf-2af95633f073' and agente_chave = 'trafego' and created_at > now() - interval '24 hours';
select id, ad_id, ad_name, campaign_id, status, started_at, duration_days from ad_tests
where dashboard_id = '<dashboard_id>' and status in ('em_teste','pendente_revisao','rodando') order by started_at;
```

## Decisões
```sql
-- registrar
insert into trafego_decisoes (user_id, produto_id, rodada, tipo, alvo_tipo, alvo_id, alvo_nome, motivo, metricas, proposta)
values ('26e09d73-5c69-4cc9-84bf-2af95633f073', '<produto_id>', 'manha', 'escalar', 'campanha', '<id>', '<nome>',
        '<hipótese>', '<jsonb>', '{"orcamento_de": 100, "orcamento_para": 120}') returning id;
-- pendentes
select * from trafego_decisoes where user_id = '26e09d73-5c69-4cc9-84bf-2af95633f073'
  and (estado in ('sugerida','aprovada') or (estado = 'executada' and (checagem_24h is null or checagem_72h is null)))
order by created_at;
```

## Relatório no chat do Cleber
```sql
insert into agente_mensagens (agente_id, papel, texto, contexto)
values ('a752a368-cead-44c6-b962-918a7e55445d', 'agente', '<texto>',
        jsonb_build_object('turno', '<rodada>', 'origem', 'skill', 'decisoes', '<ids>'::jsonb));
```
