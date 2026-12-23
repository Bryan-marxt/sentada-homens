# Pôr um produto no tráfego

Produto no tráfego = uma linha em `trafego_produtos`. Nada de código.

1. **Dashboard**: o produto precisa de um dashboard no tgtracker (Performance) com as contas de anúncio dele. É de lá
   que vem o dinheiro conciliado (`dashboard_daily_snapshot`). Sem dashboard, crie primeiro na tela.
2. **Padrão de nome**: as contas misturam produtos (ex.: a conta do MEMO roda SDA e ZUMBA), então o produto é
   reconhecido pelo NOME da campanha. Regex sem diferenciar maiúsculas, sobre o nome sem espaços invisíveis
   (ex.: SDA `^\s*SDA`, DGO `(ZUMBA|DANCE ?GO)`, Oracion `^\s*ORACION`). Nulo = todas as campanhas do dashboard.
   Conferir com:
   ```sql
   select distinct regexp_replace(campaign_name,'[\u200B-\u200D\uFEFF]','','g') from meta_ads_daily
   where date >= current_date - 14 and spend > 0 and regexp_replace(campaign_name,'[\u200B-\u200D\uFEFF]','','g') ~* '<padrão>';
   ```
3. **Números**: comece pelos critérios de teste do dashboard (`realtime_dashboards.test_criteria`: `cpa_target`,
   `verdicts.validado`, `verdicts.descartado`) e pelo ROI real dos últimos 30 dias (`trafego_dias`). Teto por dia =
   maior dia dos últimos 14 + 20 a 25%. `max_variacao_pct` 20. `autonomia` SEMPRE `sugerir` e `confirmado` false até
   o Igor conferir.
4. **Regra smart** (opcional): se o produto tiver regra no motor, ponha o id em `regra_id`. O
   `trafego_sincronizar_regras()` passa a escrever na regra as campanhas vivas que casam com o padrão (e o dashboard
   da ficha). Regra nova nasce em `simulation_mode = true`.
5. Conte no relatório da próxima rodada que o produto entrou e quais números ficaram a confirmar.
