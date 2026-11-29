import React from 'react';

interface CodeCard {
  filename: string;
  language: string;
  codeLines: { num: number; tokens: { text: string; color: string }[] }[];
}

const CODE_CARDS: CodeCard[] = [
  {
    filename: 'property_pipeline.py',
    language: 'PYTHON / FASTAPI',
    codeLines: [
      { num: 1, tokens: [{ text: '@router.get', color: '#C792EA' }, { text: '("/api/v1/properties/{prop_id}")', color: '#ECC48D' }] },
      { num: 2, tokens: [{ text: 'async def', color: '#C792EA' }, { text: ' get_property', color: '#82AAFF' }, { text: '(prop_id: ', color: '#D7E2EA' }, { text: 'str', color: '#FF5370' }, { text: '):', color: '#D7E2EA' }] },
      { num: 3, tokens: [{ text: '    cached = ', color: '#D7E2EA' }, { text: 'await', color: '#C792EA' }, { text: ' redis.get(f"prop:{prop_id}")', color: '#ECC48D' }] },
      { num: 4, tokens: [{ text: '    if', color: '#C792EA' }, { text: ' cached:', color: '#D7E2EA' }, { text: ' return', color: '#C792EA' }, { text: ' json.loads(cached)', color: '#82AAFF' }] },
      { num: 5, tokens: [{ text: '    record = ', color: '#D7E2EA' }, { text: 'await', color: '#C792EA' }, { text: ' db.fetch_one(query, {"id": prop_id})', color: '#82AAFF' }] },
      { num: 6, tokens: [{ text: '    await', color: '#C792EA' }, { text: ' redis.set(f"prop:{prop_id}", json.dumps(record), ex=3600)', color: '#ECC48D' }] },
      { num: 7, tokens: [{ text: '    return', color: '#C792EA' }, { text: ' {"status": "ok", "payload": record}', color: '#ECC48D' }] }
    ]
  },
  {
    filename: 'useRealtimeMetrics.ts',
    language: 'REACT / TYPESCRIPT',
    codeLines: [
      { num: 1, tokens: [{ text: 'export const', color: '#C792EA' }, { text: ' useRealtimeMetrics = (', color: '#82AAFF' }, { text: 'streamId: string', color: '#F78C6C' }, { text: ') => {', color: '#D7E2EA' }] },
      { num: 2, tokens: [{ text: '  const', color: '#C792EA' }, { text: ' [data, setData] = ', color: '#D7E2EA' }, { text: 'useState', color: '#82AAFF' }, { text: '<Metrics>(null);', color: '#FF5370' }] },
      { num: 3, tokens: [{ text: '  useEffect', color: '#82AAFF' }, { text: '(() => {', color: '#D7E2EA' }] },
      { num: 4, tokens: [{ text: '    const', color: '#C792EA' }, { text: ' ws = ', color: '#D7E2EA' }, { text: 'new', color: '#C792EA' }, { text: ' WebSocket(`wss://api.mayur.dev/${streamId}`);', color: '#ECC48D' }] },
      { num: 5, tokens: [{ text: '    ws.onmessage = ', color: '#D7E2EA' }, { text: '(e) =>', color: '#C792EA' }, { text: ' setData(JSON.parse(e.data));', color: '#82AAFF' }] },
      { num: 6, tokens: [{ text: '    return', color: '#C792EA' }, { text: ' () => ws.close();', color: '#D7E2EA' }] },
      { num: 7, tokens: [{ text: '  }, [streamId]);', color: '#D7E2EA' }] }
    ]
  },
  {
    filename: 'optimize_views.sql',
    language: 'POSTGRESQL / CTE',
    codeLines: [
      { num: 1, tokens: [{ text: 'WITH', color: '#C792EA' }, { text: ' property_analytics ', color: '#82AAFF' }, { text: 'AS', color: '#C792EA' }, { text: ' (', color: '#D7E2EA' }] },
      { num: 2, tokens: [{ text: '  SELECT', color: '#C792EA' }, { text: ' p.id, ', color: '#D7E2EA' }, { text: 'COUNT', color: '#82AAFF' }, { text: '(v.id) ', color: '#D7E2EA' }, { text: 'AS', color: '#C792EA' }, { text: ' total_views', color: '#F78C6C' }] },
      { num: 3, tokens: [{ text: '  FROM', color: '#C792EA' }, { text: ' properties p ', color: '#D7E2EA' }] },
      { num: 4, tokens: [{ text: '  LEFT JOIN', color: '#C792EA' }, { text: ' property_views v ', color: '#D7E2EA' }, { text: 'ON', color: '#C792EA' }, { text: ' v.prop_id = p.id', color: '#D7E2EA' }] },
      { num: 5, tokens: [{ text: '  WHERE', color: '#C792EA' }, { text: ' p.status = ', color: '#D7E2EA' }, { text: '\'ACTIVE\'', color: '#ECC48D' }, { text: ' AND', color: '#C792EA' }, { text: ' p.created_at >= NOW() - INTERVAL \'30d\'', color: '#ECC48D' }] },
      { num: 6, tokens: [{ text: '  GROUP BY', color: '#C792EA' }, { text: ' p.id', color: '#D7E2EA' }] },
      { num: 7, tokens: [{ text: ') ', color: '#D7E2EA' }, { text: 'SELECT', color: '#C792EA' }, { text: ' * ', color: '#D7E2EA' }, { text: 'FROM', color: '#C792EA' }, { text: ' property_analytics ', color: '#82AAFF' }, { text: 'WHERE', color: '#C792EA' }, { text: ' total_views > 1000;', color: '#F78C6C' }] }
    ]
  },
  {
    filename: 'docker-compose.yml',
    language: 'DOCKER / DEVOPS',
    codeLines: [
      { num: 1, tokens: [{ text: 'services:', color: '#C792EA' }] },
      { num: 2, tokens: [{ text: '  api:', color: '#82AAFF' }] },
      { num: 3, tokens: [{ text: '    build:', color: '#D7E2EA' }, { text: ' .', color: '#ECC48D' }] },
      { num: 4, tokens: [{ text: '    ports:', color: '#D7E2EA' }, { text: ' ["8000:8000"]', color: '#ECC48D' }] },
      { num: 5, tokens: [{ text: '    environment:', color: '#D7E2EA' }] },
      { num: 6, tokens: [{ text: '      - REDIS_URL=redis://cache:6379/0', color: '#ECC48D' }] },
      { num: 7, tokens: [{ text: '    restart:', color: '#D7E2EA' }, { text: ' always', color: '#FF5370' }] }
    ]
  },
  {
    filename: 'RazorpayGateway.php',
    language: 'PHP / WOOCOMMERCE',
    codeLines: [
      { num: 1, tokens: [{ text: 'public function', color: '#C792EA' }, { text: ' handle_webhook', color: '#82AAFF' }, { text: '( $request ) {', color: '#D7E2EA' }] },
      { num: 2, tokens: [{ text: '    $payload = ', color: '#D7E2EA' }, { text: '$request', color: '#FF5370' }, { text: '->get_json_params();', color: '#82AAFF' }] },
      { num: 3, tokens: [{ text: '    $sig = ', color: '#D7E2EA' }, { text: '$request', color: '#FF5370' }, { text: '->get_header(', color: '#D7E2EA' }, { text: '\'x-razorpay-signature\'', color: '#ECC48D' }, { text: ');', color: '#D7E2EA' }] },
      { num: 4, tokens: [{ text: '    if', color: '#C792EA' }, { text: ' ( ', color: '#D7E2EA' }, { text: '$this', color: '#FF5370' }, { text: '->verify_sig($payload, $sig) ) {', color: '#82AAFF' }] },
      { num: 5, tokens: [{ text: '        $order = ', color: '#D7E2EA' }, { text: 'wc_get_order', color: '#82AAFF' }, { text: '($payload[\'order_id\']);', color: '#ECC48D' }] },
      { num: 6, tokens: [{ text: '        $order->payment_complete();', color: '#82AAFF' }] },
      { num: 7, tokens: [{ text: '        return', color: '#C792EA' }, { text: ' new', color: '#C792EA' }, { text: ' WP_REST_Response([\'status\' => 200]);', color: '#ECC48D' }] }
    ]
  },
  {
    filename: 'auth_middleware.py',
    language: 'PYTHON / JWT',
    codeLines: [
      { num: 1, tokens: [{ text: '@router.post', color: '#C792EA' }, { text: '("/auth/login")', color: '#ECC48D' }] },
      { num: 2, tokens: [{ text: 'async def', color: '#C792EA' }, { text: ' login', color: '#82AAFF' }, { text: '(form: ', color: '#D7E2EA' }, { text: 'OAuth2PasswordRequestForm', color: '#FF5370' }, { text: '):', color: '#D7E2EA' }] },
      { num: 3, tokens: [{ text: '    user = ', color: '#D7E2EA' }, { text: 'await', color: '#C792EA' }, { text: ' authenticate_user(form.username, form.password)', color: '#82AAFF' }] },
      { num: 4, tokens: [{ text: '    if', color: '#C792EA' }, { text: ' not', color: '#C792EA' }, { text: ' user: ', color: '#D7E2EA' }, { text: 'raise', color: '#C792EA' }, { text: ' HTTPException(status_code=401)', color: '#FF5370' }] },
      { num: 5, tokens: [{ text: '    token = create_access_token(data={"sub": user.email})', color: '#82AAFF' }] },
      { num: 6, tokens: [{ text: '    return', color: '#C792EA' }, { text: ' {"access_token": token, "token_type": "bearer"}', color: '#ECC48D' }] },
      { num: 7, tokens: [{ text: ' ', color: '#D7E2EA' }] }
    ]
  }
];

export const MarqueeSection: React.FC = () => {
  // 2 Duplicate sets (12 cards) creates a seamless infinite loop with low GPU overhead
  const row1Cards = [...CODE_CARDS, ...CODE_CARDS];
  const reversed = [...CODE_CARDS].reverse();
  const row2Cards = [...reversed, ...reversed];

  const renderCodeCard = (card: CodeCard, idx: number) => (
    <div
      key={idx}
      className="flex-shrink-0 w-[280px] xs:w-[310px] sm:w-[390px] bg-[#111317] border border-white/10 rounded-xl sm:rounded-2xl p-3 sm:p-4.5 font-mono text-[10px] sm:text-xs shadow-md hover:border-white/25 transition-colors duration-200 select-none transform-gpu"
    >
      {/* Top Quiet Chrome: Clean path marker & language tag */}
      <div className="flex items-center justify-between pb-2.5 sm:pb-3 mb-2.5 sm:mb-3 border-b border-white/10">
        <div className="flex items-center gap-2 min-w-0">
          <span className="w-1.5 h-1.5 rounded-full bg-white/30 flex-shrink-0" />
          <span className="text-white/80 font-mono text-[11px] sm:text-xs font-medium tracking-tight truncate">
            {card.filename}
          </span>
        </div>
        <span className="text-[9px] sm:text-[10px] font-mono font-medium tracking-wider px-2 sm:px-2.5 py-0.5 rounded-full border border-white/10 bg-white/[0.04] text-white/60 flex-shrink-0 ml-2">
          {card.language}
        </span>
      </div>

      {/* Code Syntax Highlighted Lines */}
      <div className="space-y-1 sm:space-y-1.5 leading-relaxed overflow-hidden select-none">
        {card.codeLines.map((line) => (
          <div key={line.num} className="flex items-center gap-2 sm:gap-3">
            <span className="text-white/30 text-[10px] sm:text-[11px] w-3.5 sm:w-4 text-right flex-shrink-0 select-none">
              {line.num}
            </span>
            <div className="truncate">
              {line.tokens.map((tok, tIdx) => (
                <span key={tIdx} style={{ color: tok.color }}>
                  {tok.text}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <section className="bg-[#0C0C0C] pt-16 sm:pt-24 pb-14 overflow-hidden border-t border-white/10 relative">
      {/* Editorial Header Label */}
      <div className="text-center mb-6 sm:mb-8">
        <span className="inline-block px-3.5 sm:px-4 py-1 sm:py-1.5 rounded-full bg-white/[0.03] border border-white/10 text-white/60 text-[10px] sm:text-xs font-mono uppercase tracking-widest font-semibold">
          SYSTEMS / CODE / ARCHITECTURE
        </span>
      </div>

      {/* Smooth Side Gradient Vignettes */}
      <div className="absolute left-0 top-16 bottom-0 w-12 sm:w-28 bg-gradient-to-r from-[#0C0C0C] to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-16 bottom-0 w-12 sm:w-28 bg-gradient-to-l from-[#0C0C0C] to-transparent z-10 pointer-events-none" />

      <div className="flex flex-col gap-3.5 sm:gap-4 overflow-hidden w-full">
        {/* Row 1: Smooth Continuous Leftward Stream */}
        <div className="overflow-hidden w-full">
          <div className="animate-code-stream-left flex gap-3.5 sm:gap-4">
            {row1Cards.map((card, idx) => renderCodeCard(card, idx))}
          </div>
        </div>

        {/* Row 2: Smooth Continuous Rightward Stream */}
        <div className="overflow-hidden w-full">
          <div className="animate-code-stream-right flex gap-3.5 sm:gap-4">
            {row2Cards.map((card, idx) => renderCodeCard(card, idx))}
          </div>
        </div>
      </div>
    </section>
  );
};
