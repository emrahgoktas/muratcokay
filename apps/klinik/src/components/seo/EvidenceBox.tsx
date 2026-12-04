const boxes = {
  hacamat: {
    says: "NCCIH kupa sayfası ve PMID 22389674, kupayı incelenen bir uygulama olarak ele alır ve kesin bir etki hükmü kurmaz. GETAT Yönetmeliği uygulamayı yetki ve koşula bağlar. Bakanlık kupa kılavuzu engel listesini ayrıca tutar.",
    doesNot:
      "Bu kaynaklar her ağrının geçeceğini veya kupanın bir hastalığı giderdiğini yazmaz. Engel listesinin yerine bu kutu geçmez.",
  },
  "suluk-tedavisi": {
    says: "PMID 29296564 ve PMID 25370551 tıbbi sülüğü tarih ve güvenlik bağlamında derler. GETAT Yönetmeliği uygulamayı yetkili ortam ve koşula bağlar.",
    doesNot:
      "Bu kayıtlar sülüğün her dolaşım yakınmasında kullanılacağını veya cerrahinin yerini alacağını yazmaz.",
  },
  akupunktur: {
    says: "NCCIH akupunktur sayfası ile PMID 22965186 ve PMID 29198932, kronik ağrıda akupunkturu incelenen bir seçenek olarak tartışır. Etki büyüklüğü çalışmaya göre değişir.",
    doesNot:
      "Bu kaynaklar akupunkturun her hastalıkta ilk adım olduğunu veya ilaç takibinin bırakılacağını yazmaz.",
  },
  "ozon-tedavisi": {
    says: "PMID 22470237 ve PMID 28744342 ozon uygulamasını klinik derleme düzeyinde özetler. GETAT Yönetmeliği yöntemi yetki ve koşula bağlar.",
    doesNot:
      "Bu derlemeler ozonun her hastalığı giderdiğini veya evde kullanılacağını yazmaz. Doz şeması bu kutuda yoktur.",
  },
} as const;

export function EvidenceBox({ slug }: { slug: string }) {
  const box = boxes[slug as keyof typeof boxes];
  if (!box) return null;

  return (
    <aside className="mt-8 rounded-2xl border border-primary/15 bg-primary/5 p-5" aria-label="Kanıt sınırı">
      <h2 className="text-lg font-semibold text-primary">Kanıt ne diyor, ne demiyor</h2>
      <p className="mt-3 text-sm leading-7 text-mutedText">
        <strong className="text-foreground">Ne diyor. </strong>
        {box.says}
      </p>
      <p className="mt-2 text-sm leading-7 text-mutedText">
        <strong className="text-foreground">Ne demiyor. </strong>
        {box.doesNot}
      </p>
    </aside>
  );
}
