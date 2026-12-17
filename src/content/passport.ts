export const memories = {
  castle: {
    title: 'Disneyland',
    photo: 'disneyland',
    story: 'Appena si vede il castello ci viene da sorridere. A Disneyland siamo tornati bambini insieme, con la stessa domanda dopo ogni giro. «Ne facciamo un altro?»',
    hint: 'Tra i rami in fiore, a sinistra del torii.',
    path: 'M6 38h36M9 38V21h9v17m12 0V21h9v17M6 21l7-12 7 12m8 0 7-12 7 12M18 18l6-12 6 12M21 38v-6a3 3 0 0 1 6 0v6M24 6V2l6 2-6 2',
  },
  comics: {
    title: 'Lucca Comics',
    photo: 'lucca',
    story: 'Tra i vicoli di Lucca, ogni due passi uno di noi si fermava a dire «Guarda lì!». Alla fine, la parte più bella era vedere cosa aveva fatto brillare gli occhi all’altro.',
    hint: 'Qualcuno sta provando gli occhiali di Jacopo.',
    path: 'M7 9h34v23H24L13 41l2-9H7ZM13 21l6-2-2-5 7 4 5-6-1 7 8 1-7 3 2 5-8-4-6 4 2-5Z',
  },
  japan: {
    title: 'Giappone',
    photo: 'giappone',
    story: 'Nel nostro viaggio in Giappone c’è un’isola che ricorderemo per sempre. A Miyajima, Jacopo ha chiesto ad Agnese di sposarlo. E quel sì ci ha portati fino a qui.',
    hint: 'Controlla il timbro del Paese in cui ci siamo fidanzati.',
    path: 'M4 8q20 5 40 0l-3 5q-17 4-34 0ZM8 21h32M15 15l-2 24m20-24 2 24M22 15v5h4v-5M6 39q6-3 12 0t12 0t12 0',
  },
  island: {
    title: 'Viaggio in Sicilia',
    photo: 'sicilia',
    story: 'Se chiudiamo gli occhi e pensiamo alla Sicilia, ci torna in mente la luce del mare. E quella voglia di allungare la strada del ritorno per vederlo ancora un po’.',
    hint: 'È in anticipo per il brindisi. Guarda sotto l’orario.',
    path: 'M12 37C1 27 19 10 29 16S37 37 19 39L14 42ZM28 16Q26 8 35 5M30 11Q41 6 43 15Q33 18 30 11ZM27 12Q18 14 14 5Q24 3 27 12M13 29l2-3',
  },
  alps: {
    title: 'Austria',
    photo: 'austria',
    story: 'Dell’Austria ci portiamo a casa il verde delle montagne e la calma di certe mattine. Quelle in cui possiamo prendercela comoda e decidere insieme dove andare.',
    hint: 'Apri la domanda su come vestirsi.',
    path: 'M3 37 21 7l18 30ZM12 23l7-3 4 4 5-5M30 22l5-8 10 23h-6M5 41h38',
  },
  degree: {
    title: 'La laurea di Jacopo',
    photo: 'laurea',
    story: 'Il giorno della laurea di Jacopo, dopo l’ultima domanda e tutti gli applausi, è arrivato il momento che aspettavamo. Un abbraccio, un respiro e finalmente la festa.',
    hint: 'Vicino al regalo, accanto alla pallina di fuliggine.',
    path: 'M3 17 24 7l21 10-21 10ZM12 22v11q12 9 24 0V22M42 19v13l-2 5h4l-2-5',
  },
  family: {
    title: 'I nipoti di Agnese',
    photo: 'nipoti',
    story: 'Quando ci sono i nipoti di Agnese, basta sedersi per terra e in un attimo siamo dentro un gioco. Le regole cambiano di continuo e, guarda caso, vincono sempre loro.',
    hint: 'Ha raggiunto la fine della pagina e vuole tornare su.',
    path: 'M24 39C-8 19 13 3 24 17 35 3 56 19 24 39ZM24 33C8 23 19 16 24 23 29 16 40 23 24 33Z',
  },
}

export type Memory = keyof typeof memories
export const stops = Object.keys(memories) as Memory[]

export const letter = 'A Miyajima eravamo in due. Quando abbiamo iniziato a immaginare il giorno del nostro matrimonio, però, c’eravate già anche voi. Vi abbiamo immaginati tra i banchi della chiesa, a tavola con noi, in mezzo a un abbraccio. Grazie per aver fatto un pezzetto di strada con noi. Vi vogliamo bene.'
