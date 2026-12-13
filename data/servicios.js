// Servicios de la iglesia, del más reciente al más antiguo.
// Se genera solo cada domingo desde Fe-Diaria/servicios/*.json (sync_app_servicios.py).
// El primero se muestra como "Servicio de la semana"; los demás quedan en "Servicios anteriores".

const CHURCH_URL = "https://www.wwjdchurch.com/servicio";

const SERVICIOS = [
  {
    "video": "https://www.youtube.com/watch?v=IqX60nyA51g",
    "fecha": {
      "es": "13 de diciembre de 2026",
      "en": "December 13, 2026"
    },
    "titulo": {
      "es": "Los equipos y los fanáticos",
      "en": "Teams and Fans"
    },
    "serie": {
      "es": "Serie: Juan · Pr. Mario Ferro & Nelly Moreno",
      "en": "Series: John · Pastors Mario Ferro & Nelly Moreno"
    },
    "pasaje": {
      "es": "Juan 12:19-26",
      "en": "John 12:19-26"
    },
    "idea": {
      "es": "Jesús habló de que había llegado la hora de ser glorificado, y la cruz, que parecía derrota, fue en realidad gloria. Como el grano de trigo que muere para dar fruto, Jesús da vida nueva a quien le sigue. El predicador comparó esto con cambiar de equipo: quien encuentra la cruz pasa del equipo de la muerte al de la vida.",
      "en": "Jesus said the hour had come for him to be glorified, and the cross, which looked like defeat, was actually glory. Like a grain of wheat that dies to produce fruit, Jesus gives new life to those who follow him. The preacher compared this to changing teams: whoever finds the cross moves from the team of death to the team of life."
    },
    "puntos": {
      "es": [
        "Los griegos buscan a Jesús (Juan 12:20-22). Felipe y Andrés les ayudan a llegar a él. El predicador invitó a la iglesia a llevar personas a la obra de teatro y a compartir el evangelio con quienes no irían a una iglesia por sí mismos.",
        "“Ha llegado la hora” (Juan 12:23). Jesús habla de su gloria, que llega por la cruz. Génesis 12:3 y Génesis 3:15 muestran que Dios cumplió su promesa a través de Jesús, descendiente de la mujer. La cruz es gloria, no derrota.",
        "El grano de trigo (Juan 12:24). Si el grano no muere, queda solo; si muere, da mucho fruto. Dios usa lo que parece una pérdida para producir vida.",
        "Seguir a Jesús (Juan 12:25-26). “Si alguno me sirve, sígame.” El predicador contó que cambió de equipos muchas veces, hasta que descubrió la cruz y se cambió al equipo de Jesús, que es el que gana.",
        "Dios está con nosotros en las pruebas. Las circunstancias pasan, pero lo eterno permanece: Jesús dijo “No temas, yo estoy contigo”. Hablar de la gratitud fue una enseñanza espiritual, no un consejo médico."
      ],
      "en": [
        "The Greeks seek Jesus (John 12:20-22). Philip and Andrew help them reach him. The preacher invited the church to bring people to the play and to share the gospel with those who would not come to church on their own.",
        "“The hour has come” (John 12:23). Jesus speaks of his glory, which comes through the cross. Genesis 12:3 and Genesis 3:15 show God keeping his promise through Jesus, the offspring of the woman. The cross is glory, not defeat.",
        "The grain of wheat (John 12:24). If the grain does not die, it remains alone; if it dies, it bears much fruit. God uses what looks like a loss to produce life.",
        "Following Jesus (John 12:25-26). “If anyone serves me, they must follow me.” The preacher shared that he changed teams many times until he discovered the cross and switched to Jesus’s team, the one that wins.",
        "God is with us in trials. Circumstances pass, but what is eternal remains: Jesus said “Do not be afraid, I am with you.” Speaking about gratitude was a spiritual teaching, not medical advice."
      ]
    },
    "versiculo": {
      "es": "\"De cierto, de cierto os digo que si el grano de trigo no cae en la tierra y muere, queda solo; pero si muere, lleva mucho fruto.\" — Juan 12:24",
      "en": "\"Very truly I tell you, unless a kernel of wheat falls to the ground and dies, it remains only a single seed. But if it dies, it produces many seeds.\" — John 12:24"
    },
    "pregunta": {
      "es": "Si el grano de trigo da fruto cuando muere, ¿qué parte de tu vida necesitas entregar a Dios para que dé fruto? ¿Has cambiado de “equipo” alguna vez en tu vida espiritual?",
      "en": "If a grain of wheat bears fruit when it dies, what part of your life do you need to give to God so that it can bear fruit? Have you ever changed “teams” in your spiritual life?"
    },
    "oracion": {
      "es": "Padre, hoy quiero que hagas un milagro en mi ser. Confieso con mi boca que Jesús es mi Señor y creo que resucitó de los muertos. Gracias por llamarme, por escogerme, por sanarme, por salvarme y por cambiarme. Ayúdame a seguir a Jesús cada día. Amén.",
      "en": "Father, today I want you to do a miracle in my being. I confess with my mouth that Jesus is my Lord, and I believe that he rose from the dead. Thank you for calling me, choosing me, healing me, saving me, and changing me. Help me to follow Jesus every day. Amen."
    }
  },
  {
    "video": "https://www.youtube.com/watch?v=rYjcBOV2iH0",
    "fecha": {
      "es": "28 de noviembre de 2026",
      "en": "November 28, 2026"
    },
    "titulo": {
      "es": "Mi papel y mi personaje",
      "en": "My Role and My Character"
    },
    "serie": {
      "es": "Serie: Juan · Pr. Mario Ferro y Nelly Moreno",
      "en": "Series: John · Pastors Mario Ferro & Nelly Moreno"
    },
    "pasaje": {
      "es": "Juan 12:1-11",
      "en": "John 12:1-11"
    },
    "idea": {
      "es": "Basado en Juan 12:1-11, el pastor explicó que cada persona de la cena en Betania representa una actitud, y que todos podemos identificarnos con alguna de ellas. Cada creyente es como Lázaro: tiene un testimonio que contar para la gloria de Dios, y a medida que la fe madura podemos pasar a mejores personajes, aunque el de Jesús ya está ocupado. Se habló también de la salud; esto no es un consejo médico, así que consulta a tu médico.",
      "en": "Based on John 12:1-11, the pastor explained that each person at the dinner in Bethany reflects an attitude, and we can all see ourselves in one of them. Every believer is like Lazarus: they have a testimony to share for God's glory, and as faith matures we can move to better roles, though Jesus' role is already taken. Health was also mentioned; this is not medical advice, so please consult your doctor."
    },
    "puntos": {
      "es": [
        "Los personajes de Juan 12:1-11 muestran actitudes: Lázaro se dejaba amar y es testimonio vivo; Marta sirve con amor; María da lo mejor de sí sin importarle el qué dirán; Judas critica y no aporta.",
        "La multitud buscaba un milagro, y los líderes religiosos se llenaron de odio hasta querer matar a Lázaro. Una religión sin amor endurece el corazón.",
        "Cada creyente es un Lázaro: tenemos que contar lo que Dios hizo en nuestra vida, para que el nombre de Jesús sea exaltado.",
        "Podemos cambiar de personaje a medida que crecemos en la fe. Solo el lugar de Jesús ya está ocupado.",
        "Hay que soltar el juicio, la murmuración, el rencor y la ofensa, y pedir perdón. La gratitud nos fortalece por dentro."
      ],
      "en": [
        "The characters in John 12:1-11 show attitudes: Lazarus let himself be loved and is a living testimony; Martha served with love; Mary gave her best without worrying about what others would say; Judas criticized and contributed nothing.",
        "The crowd came looking for a miracle, and the religious leaders filled with hatred to the point of wanting to kill Lazarus. Religion without love hardens the heart.",
        "Every believer is a Lazarus: we must share what God has done in our lives so that the name of Jesus is exalted.",
        "We can change characters as we grow in faith. Only Jesus' place is already taken.",
        "We must let go of judgment, grumbling, resentment and offense, and ask for forgiveness. Gratitude strengthens us from within."
      ]
    },
    "versiculo": {
      "es": "\"Seis días antes de la pascua vino Jesús a Betania, donde estaba Lázaro, el que había estado muerto, y a quien había resucitado de los muertos.\" — Juan 12:1 (RVR1960)",
      "en": "\"Six days before the Passover, Jesus came to Bethany, where Lazarus lived, whom he had raised from the dead.\" — John 12:1 (NIV)"
    },
    "pregunta": {
      "es": "¿Con cuál personaje de Juan 12:1-11 te identificas hoy, y qué testimonio de Dios puedes compartir esta semana?",
      "en": "Which character from John 12:1-11 do you see yourself in today, and what testimony of God's work can you share this week?"
    },
    "oracion": {
      "es": "Padre, quiero que tu Palabra sea un espejo que me muestre lo que hago mal y lo que nos destruye a mí y a los que amo. Perdóname por mis pecados. Aquí estoy porque quiero cambiar, crecer y dar testimonio de lo que tú haces en mi vida. Sácame de toda hipocresía y religiosidad. Amén.",
      "en": "Father, I want your Word to be a mirror that shows me what I do wrong and what destroys me and those I love. Forgive my sins. Here I am because I want to change, grow, and give testimony of what you do in my life. Free me from all hypocrisy and religiosity. Amen."
    }
  },
  {
    "video": "https://www.youtube.com/watch?v=5OdvYbQ27Q4",
    "fecha": {
      "es": "Domingo 22 de noviembre de 2026",
      "en": "Sunday, November 22, 2026"
    },
    "titulo": {
      "es": "Nardo puro",
      "en": "Pure Nard"
    },
    "serie": {
      "es": "Serie: Juan · Pr. Mario Ferro y Nelly Moreno",
      "en": "Series: John · Pastors Mario Ferro and Nelly Moreno"
    },
    "pasaje": {
      "es": "Juan 12:1-8",
      "en": "John 12:1-8"
    },
    "idea": {
      "es": "María entendió con el corazón lo que otros no entendían con la mente. Ella puso a Jesús primero, con lo mejor que tenía, y el mensaje invita a hacer lo mismo: dar a Dios lo primero y no solo lo que sobra. Los testimonios de salud compartidos en el servicio no son consejo médico.",
      "en": "Mary understood with her heart what others did not grasp with their minds. She put Jesus first and gave him her best, and the message invites us to do the same: give God the first place, not just what is left over. The health testimonies shared in the service are not medical advice."
    },
    "puntos": {
      "es": [
        "Juan 12 muestra la cena en Betania: Lázaro, resucitado, estaba a la mesa con Jesús. María tomó un perfume de nardo puro, muy caro, y ungió los pies de Jesús con él.",
        "Judas criticó el gesto diciendo que el perfume podía venderse para los pobres. El pastor explicó que Juan dice que Judas era ladrón y que no le importaban los pobres.",
        "Jesús dijo: «Déjala». Según el mensaje, no decía que los pobres no importen, sino que ese día la prioridad era ungirlo para su sepultura.",
        "Marta servía con afán y María se sentaba a los pies de Jesús. Jesús dijo que María escogió la mejor parte (Lucas 10). Hace falta equilibrio entre servir y pasar tiempo con Dios.",
        "La pregunta del servicio fue: ¿qué le das tú a Jesús? Dar lo primero, no lo que sobra, es lo que permite estar firmes en la prueba y dejar que el temor se vaya. Se animó a dar un paso más en oración, lectura de la Biblia y servicio, y a cuidar en qué se gasta el tiempo."
      ],
      "en": [
        "John 12 shows the dinner in Bethany: Lazarus, raised from the dead, was at the table with Jesus. Mary took a very expensive jar of pure nard and anointed Jesus' feet with it.",
        "Judas criticized the act, saying the perfume could have been sold for the poor. The pastor explained that John says Judas was a thief and did not really care about the poor.",
        "Jesus said, \"Leave her alone.\" According to the message, he was not saying the poor do not matter, but that the priority that day was anointing him for his burial.",
        "Martha served busily while Mary sat at Jesus' feet. Jesus said Mary chose the better part (Luke 10). The message called for balance between serving and spending time with God.",
        "The question of the service was: what do you give to Jesus? Giving him the first place, not what is left over, is what keeps us steady in trials and lets fear go. People were encouraged to take one more step in prayer, Bible reading, and service, and to watch how they spend their time."
      ]
    },
    "versiculo": {
      "es": "\"Entonces María tomó una libra de perfume de nardo puro, de mucho precio, y ungió los pies de Jesús, y los enjugó con sus cabellos; y la casa se llenó del olor del perfume.\" — Juan 12:3",
      "en": "\"Then Mary took about a pint of pure nard, an expensive perfume; she poured it on Jesus' feet and wiped his feet with her hair. And the house was filled with the fragrance of the perfume.\" — John 12:3"
    },
    "pregunta": {
      "es": "¿Qué lugar ocupa Jesús en tu corazón hoy: es lo primero o solo lo que queda de tu tiempo y energía?",
      "en": "What place does Jesus have in your heart today: is he first, or only what is left of your time and energy?"
    },
    "oracion": {
      "es": "Padre, reconozco que a veces pongo otras cosas primero. Hoy quiero ponerte en el primer lugar de mi corazón, darte lo mejor de mi tiempo y ayudarme a escuchar tu voz más que mis temores. Quita el temor de mi vida y hazme una persona que te ama. En el nombre de Jesús. Amén.",
      "en": "Father, I admit that sometimes I put other things first. Today I want to put you in first place in my heart, give you the best of my time, and help me hear your voice more than my fears. Take away the fear in my life and make me a person who loves you. In the name of Jesus. Amen."
    }
  },
  {
    "video": "https://www.youtube.com/watch?v=4v4cUPeMU_s",
    "fecha": {
      "es": "15 de noviembre de 2026",
      "en": "November 15, 2026"
    },
    "titulo": {
      "es": "Matar al justo",
      "en": "Killing the Righteous One"
    },
    "serie": {
      "es": "Serie: Juan · Pr. Mario Ferro & Nelly Moreno",
      "en": "Series: John · Pastors Mario Ferro & Nelly Moreno"
    },
    "pasaje": {
      "es": "Juan 11:53-57",
      "en": "John 11:53-57"
    },
    "idea": {
      "es": "Basado en Juan 11:53-57, el pastor explica que, después de que Jesús resucitó a Lázaro, los líderes acordaron matarlo porque era justo y decía la verdad. Advierte que callar ante lo que hace la cultura nos vuelve parte de ella, y que la religión sin un corazón limpio puede volvernos hipócritas. Termina llamando a pedirle a Dios un corazón puro y a ser cada vez más como el justo.",
      "en": "Based on John 11:53-57, the pastor explains that after Jesus raised Lazarus, the leaders agreed to kill him because he was righteous and spoke the truth. He warns that staying silent about what the culture does makes us part of it, and that religion without a clean heart can make us hypocrites. He closes by calling us to ask God for a pure heart and to become more like the righteous one."
    },
    "puntos": {
      "es": [
        "Jesús fue odiado por hacer lo bueno y decir la verdad. Después de resucitar a Lázaro, los líderes acordaron matarlo.",
        "No oponerse a lo que hace la cultura nos hace parte de ella, aunque no lo digamos en voz alta.",
        "La religión puede esconder un corazón impuro: los líderes se purificaban por fuera mientras planeaban un homicidio. Hay que examinar el juicio, la murmuración y la hipocresía.",
        "Jesús se apartó a Efraín porque su hora no había llegado. Dios tiene su tiempo para cada cosa, y en la espera hay que orar y confiar.",
        "La Palabra de Dios, no la tradición ni lo aprendido en el pasado, debe transformar nuestra forma de pensar y de actuar. Dios tiene una versión verdadera de cada persona."
      ],
      "en": [
        "Jesus was hated for doing good and speaking the truth. After he raised Lazarus, the leaders agreed to kill him.",
        "Not opposing what the culture does makes us part of it, even if we never say it out loud.",
        "Religion can hide an impure heart: the leaders were ceremonially clean on the outside while planning a murder. We need to examine our judgment, gossip, and hypocrisy.",
        "Jesus withdrew to Ephraim because his hour had not yet come. God has his timing for everything, and while we wait we pray and trust him.",
        "God's Word, not tradition or what we learned in the past, should transform how we think and act. God has a true version of each person."
      ]
    },
    "versiculo": {
      "es": "\"Así que desde aquel día acordaron matarle.\" — Juan 11:53 (RVR1960)",
      "en": "\"So from that day on they plotted to take his life.\" — John 11:53 (NIV)"
    },
    "pregunta": {
      "es": "¿Me he quedado callado ante algo que está mal, como si fuera parte de la cultura? ¿Qué puedo cambiar esta semana para ser más como el justo?",
      "en": "Have I stayed silent about something that is wrong, as if it were part of the culture? What can I change this week to be more like the righteous one?"
    },
    "oracion": {
      "es": "Señor, purifica mis pensamientos y mi corazón. Líbrame de la hipocresía, del juicio y de la murmuración. Ayúdame a ser como el justo y a confiar en tu tiempo. En el nombre de Jesús, amén.",
      "en": "Lord, purify my thoughts and my heart. Free me from hypocrisy, judgment, and gossip. Help me to be like the righteous one and to trust in your timing. In the name of Jesus, amen."
    }
  },
  {
    "video": "https://www.youtube.com/watch?v=HNrxKBanwpM",
    "fecha": {
      "es": "8 de noviembre de 2026",
      "en": "November 8, 2026"
    },
    "titulo": {
      "es": "La incredulidad",
      "en": "Disbelief"
    },
    "serie": {
      "es": "Serie: Juan · Pr. Mario Ferro y Nelly Moreno",
      "en": "Series: John · Pastors Mario Ferro & Nelly Moreno"
    },
    "pasaje": {
      "es": "Juan 11:45-53",
      "en": "John 11:45-53"
    },
    "idea": {
      "es": "Después de que Jesús resucitó a Lázaro, muchos creyeron en Él. Pero otros vieron el mismo milagro y fueron a acusarlo ante los fariseos, y los líderes religiosos decidieron matarlo. La incredulidad nace de un corazón duro y de amar el poder y el dinero. Aun así, Dios usa a personas imperfectas, con la fe que tengan, para contarle al mundo de Jesús.",
      "en": "After Jesus raised Lazarus, many believed in Him. But others saw the same miracle and went to report Him to the Pharisees, and the religious leaders decided to kill Him. Unbelief grows out of a hard heart and a love of power and money. Even so, God uses imperfect people, with whatever faith they have, to tell the world about Jesus."
    },
    "puntos": {
      "es": [
        "Muchos creyeron porque vieron el amor de Jesús cuando resucitó a Lázaro. El Pastor Mario contó que a él le gusta abrir el corazón de la gente con gestos de amor y tiempo, para luego compartirles el evangelio. Todos merecen escucharlo.",
        "Algunos vieron el mismo milagro y fueron de chismosos a los fariseos. Así de duro puede ser el corazón humano, como el de Judas. Pidámosle a Dios un corazón blandito para creer, y no juzguemos por las apariencias, como le pasó al pastor con el joven pianista del concierto.",
        "Los líderes tenían miedo de perder su lugar y su nación. Cuando el corazón de un líder está en las ganancias, se olvida de Dios y de las personas. Necesitamos comida, casa y seguro, pero si ponemos los ojos en Dios, esas cosas llegan como consecuencia. El amor al dinero es la raíz de todos los males.",
        "Dios usa para Su gloria hasta lo malo que hacen las personas. Caifás, sin saberlo, profetizó que Jesús moriría por la nación y por reunir a los hijos de Dios. Además, en 1990 se halló el osario de Caifás, y eso confirma que los personajes de la Biblia existieron.",
        "Somos envases imperfectos de la perfección de Dios. La pastora Nelly explicó que a algunos les conviene no creer, porque creer significa aceptar que Dios lo ve todo, aun en lo secreto. Jesús vino por los pecadores y nos invita a entregarle lo que tenemos escondido y a caminar con Él cada día."
      ],
      "en": [
        "Many believed because they saw Jesus' love when He raised Lazarus. Pastor Mario shared that he likes to open people's hearts with acts of love and his time, and then share the gospel with them. Everyone deserves to hear it.",
        "Some saw the same miracle and went to tell on Jesus to the Pharisees. That is how hard the human heart can be, like Judas's. Let's ask God for a soft heart that can believe, and let's not judge by appearances, as the pastor did with the young pianist at the concert.",
        "The leaders were afraid of losing their place and their nation. When a leader's heart is set on profit, he forgets God and people. We need food, a home and insurance, but if we keep our eyes on God, those things come as a result. The love of money is the root of all evil.",
        "God uses even people's evil for His glory. Without knowing it, Caiaphas prophesied that Jesus would die for the nation and to bring God's children together. Also, Caiaphas's ossuary was found in 1990, which confirms that the people in the Bible really existed.",
        "We are imperfect vessels of God's perfection. Pastor Nelly explained that not believing is convenient for some, because believing means accepting that God sees everything, even in secret. Jesus came for sinners and invites us to hand Him what we keep hidden and to walk with Him every day."
      ]
    },
    "versiculo": {
      "es": "\"Entonces muchos de los judíos que habían venido para acompañar a María, y vieron lo que hizo Jesús, creyeron en él.\" — Juan 11:45",
      "en": "\"Therefore many of the Jews who had come to visit Mary, and had seen what Jesus did, believed in him.\" — John 11:45"
    },
    "pregunta": {
      "es": "¿Hay algo que escondemos de Dios o alguna área donde nos cuesta creer? ¿Qué gesto de amor podemos tener esta semana con alguien para compartirle de Jesús?",
      "en": "Is there something we hide from God, or an area where it's hard for us to believe? What act of love can we show someone this week so we can share Jesus with them?"
    },
    "oracion": {
      "es": "Padre, ayuda nuestra incredulidad. Danos un corazón blandito que crea en Ti. Tú sabes todo lo que hacemos, aun en lo secreto. Perdónanos y límpianos. Quita de nosotros el amor al dinero y el juzgar a los demás. Aunque somos imperfectos, úsanos para contarle a otros lo que Jesús ha hecho en nuestra vida. En el nombre de Jesús, amén.",
      "en": "Father, help our unbelief. Give us a soft heart that believes in You. You know everything we do, even in secret. Forgive us and make us clean. Take away our love of money and our judging of others. Even though we are imperfect, use us to tell others what Jesus has done in our lives. In Jesus' name, amen."
    }
  },
  {
    "video": "https://www.youtube.com/watch?v=ZB8SFBhX_Wg",
    "fecha": {
      "es": "1 de noviembre de 2026",
      "en": "November 1, 2026"
    },
    "titulo": {
      "es": "La muerte no es el fin (Parte II)",
      "en": "Death Is Not the End (Part II)"
    },
    "serie": {
      "es": "Serie: Juan · Pr. Mario Ferro y Nelly Moreno",
      "en": "Series: John · Pastors Mario Ferro & Nelly Moreno"
    },
    "pasaje": {
      "es": "Juan 11:5-44",
      "en": "John 11:5-44"
    },
    "idea": {
      "es": "Con la historia de Lázaro aprendemos que Jesús es la resurrección y la vida, así que quien cree en Él no tiene que temerle a la muerte. Aunque no entendamos lo que Dios hace, Él sigue en control y le duele lo que a nosotros nos duele. Mientras estemos en esta tierra tenemos una razón para decir «quiero vivir»: contarle al mundo lo que Jesús ha hecho en nuestra vida.",
      "en": "Through the story of Lazarus we learn that Jesus is the resurrection and the life, so whoever believes in Him does not need to fear death. Even when we don't understand what God is doing, He is still in control, and what hurts us hurts Him too. While we are on this earth we have a reason to say \"I want to live\": to tell the world what Jesus has done in our lives."
    },
    "puntos": {
      "es": [
        "Dios está en control aunque no lo entendamos: Jesús se quedó dos días más antes de ir a ver a Lázaro, y los discípulos no entendían sus palabras. Los planes de Dios son más altos que los nuestros. El pastor contó que hace una lista de todo lo que Dios ha hecho por él, porque nuestra mente se acuerda de lo malo y se olvida de lo bueno.",
        "«Yo soy la resurrección y la vida»: quien cree en Jesús pasa de muerte a vida, y esa vida es para siempre. Por eso podemos estar seguros de nuestra salvación (Romanos 10:9) y no vivir con miedo a la muerte.",
        "«Jesús lloró» (Juan 11:35): a Dios le importamos. Jesús siente nuestro dolor y nuestras lágrimas, y se hizo hombre para vivir la vida humana por completo.",
        "«Quiero vivir»: con la historia del anciano que volvió a tener propósito sembrando una huerta, y con el testimonio de Don Piper, el pastor enseñó que cada herida puede tener un propósito en Cristo y servir para contar lo que Dios ha hecho. (Nota: esto es una enseñanza de fe, no un consejo médico; ante cualquier enfermedad, consulta a un profesional de la salud).",
        "Gratitud en vez de queja: la pastora Nelly dejó de tarea hacer una lista de las cosas por las que nos quejamos y empezar a dar gracias y a bendecir cada una, confiando en que a los que aman a Dios todas las cosas les ayudan a bien."
      ],
      "en": [
        "God is in control even when we don't understand: Jesus stayed two more days before going to Lazarus, and the disciples didn't understand what He meant. God's plans are higher than ours. The pastor shared that he keeps a list of everything God has done for him, because our minds remember the bad and forget the good.",
        "\"I am the resurrection and the life\": whoever believes in Jesus passes from death to life, and that life lasts forever. That's why we can be sure of our salvation (Romans 10:9) and not live in fear of death.",
        "\"Jesus wept\" (John 11:35): we matter to God. Jesus feels our pain and our tears, and He became a man to live human life to the full.",
        "\"I want to live\": through the story of an elderly man who found purpose again by planting a garden, and the testimony of Don Piper, the pastor taught that every wound can have a purpose in Christ and become a way to share what God has done. (Note: this is a teaching of faith, not medical advice; for any illness, please see a health professional.)",
        "Gratitude instead of complaining: Pastor Nelly gave homework to write a list of the things we complain about, then give thanks for each one and bless it, trusting that all things work together for good for those who love God."
      ]
    },
    "versiculo": {
      "es": "\"Le dijo Jesús: Yo soy la resurrección y la vida; el que cree en mí, aunque esté muerto, vivirá.\" — Juan 11:25 (RVR1960)",
      "en": "\"Jesus said to her, 'I am the resurrection and the life. The one who believes in me will live, even though they die.'\" — John 11:25 (NIV)"
    },
    "pregunta": {
      "es": "¿Qué cosas buenas ha hecho Dios en nuestra familia que se nos han olvidado? Hagamos juntos una lista y, en vez de quejarnos, demos gracias por cada una.",
      "en": "What good things has God done in our family that we have forgotten? Let's make a list together and, instead of complaining, give thanks for each one."
    },
    "oracion": {
      "es": "Padre, gracias porque Jesús es la resurrección y la vida y porque estás en control aunque no entendamos todo. Gracias porque te importa nuestro dolor. Quita de nosotros el miedo y la queja, llénanos de gratitud y danos ganas de vivir para contarles a otros lo que has hecho en nuestra vida. En el nombre de Jesús, amén.",
      "en": "Father, thank You that Jesus is the resurrection and the life, and that You are in control even when we don't understand everything. Thank You for caring about our pain. Take away our fear and complaining, fill us with gratitude, and give us the desire to live so we can tell others what You have done in our lives. In Jesus' name, amen."
    }
  },
  {
    "video": "https://www.youtube.com/watch?v=kGdf6ilv4zY",
    "fecha": {
      "es": "Domingo 25 de octubre de 2026",
      "en": "Sunday, October 25, 2026"
    },
    "titulo": {
      "es": "La muerte no es el fin",
      "en": "Death Is Not the End"
    },
    "serie": {
      "es": "Serie: Juan · Pr. Mario Ferro y Pra. Nelly Moreno",
      "en": "Series: John · Pastors Mario Ferro & Nelly Moreno"
    },
    "pasaje": {
      "es": "Juan 11:1-4",
      "en": "John 11:1-4"
    },
    "idea": {
      "es": "Cuando Lázaro se enfermó, sus hermanas no le recordaron a Jesús lo que merecían. Solo le dijeron: \"el que amas está enfermo\". Jesús respondió que esa enfermedad era para la gloria de Dios. Aunque las cosas se vean mal, Dios se glorifica en medio de la prueba, y por la fe en Jesús podemos estar seguros de que la muerte no es el fin.",
      "en": "When Lazarus got sick, his sisters didn't remind Jesus of what they deserved. They simply said, \"the one you love is sick.\" Jesus answered that this sickness was for God's glory. Even when things look bad, God is glorified in the middle of the trial, and through faith in Jesus we can be sure that death is not the end."
    },
    "puntos": {
      "es": [
        "María, Marta y Lázaro eran muy cercanos a Jesús. Juan adelanta que María fue la que ungió a Jesús con un perfume carísimo (hoy costaría unos $65.000) y le secó los pies con su cabello. En una época en que a las mujeres no se las tomaba en cuenta, Jesús les dio dignidad y un lugar importante.",
        "Las hermanas no mencionaron sus méritos. Solo dijeron: \"Señor, el que amas está enfermo\", y dejaron la decisión en manos de Jesús. Nuestra naturaleza dice \"merecía mucho y recibí poco\", pero el evangelio enseña que merecíamos la muerte y recibimos perdón y gracia.",
        "Está bien sentirnos tristes o sentir lástima de nosotros mismos; esos sentimientos son humanos y válidos. Pero podemos pedirle al Espíritu Santo que nos ayude a dar un paso más: dejar de mirarnos solo a nosotros y llevar el amor de Dios a quienes sufren.",
        "\"Esta enfermedad no es para muerte, sino para la gloria de Dios\" (como con el ciego de Juan 9). Romanos 8:28 nos recuerda que a los que aman a Dios todo les ayuda a bien. No hay que avergonzarse de estar enfermos, deprimidos o sin trabajo: no es un castigo de Dios, y podemos descansar en Él. (Nota: esto es una enseñanza espiritual, no un consejo médico; ante problemas de salud física o emocional, busca también ayuda profesional).",
        "Nadie va al cielo por ser bueno o por haber sufrido. La salvación es por fe en Jesús (Romanos 10:9). El pastor contó la historia de un amigo actor que rechazó a Cristo y murió pocos días después. Cada persona elige entre la vida y la muerte, y hoy podemos elegir la vida eterna."
      ],
      "en": [
        "Mary, Martha and Lazarus were very close to Jesus. John jumps ahead to tell us that Mary was the one who anointed Jesus with a very expensive perfume (about $65,000 today) and wiped His feet with her hair. In a time when women were ignored, Jesus gave them dignity and an important place.",
        "The sisters didn't list their merits. They simply said, \"Lord, the one you love is sick,\" and left the decision with Jesus. Our nature says \"I deserved so much and got so little,\" but the gospel teaches that we deserved death and received forgiveness and grace.",
        "It's okay to feel sad or to feel sorry for ourselves; those feelings are human and valid. But we can ask the Holy Spirit to help us take one more step: stop looking only at ourselves and bring God's love to people who are hurting.",
        "\"This sickness will not end in death; it is for God's glory\" (just like the blind man in John 9). Romans 8:28 reminds us that all things work together for good for those who love God. We don't need to be ashamed of being sick, depressed or out of work: it is not God punishing us, and we can rest in Him. (Note: this is spiritual teaching, not medical advice; for physical or emotional health problems, please also seek professional help.)",
        "No one goes to heaven for being good or for having suffered. Salvation is through faith in Jesus (Romans 10:9). The pastor told the story of an actor friend who rejected Christ and died a few days later. Each person chooses between life and death, and today we can choose eternal life."
      ]
    },
    "versiculo": {
      "es": "\"Oyéndolo Jesús, dijo: Esta enfermedad no es para muerte, sino para la gloria de Dios, para que el Hijo de Dios sea glorificado por ella.\" — Juan 11:4 (RVR1960)",
      "en": "\"When he heard this, Jesus said, 'This sickness will not end in death. No, it is for God's glory so that God's Son may be glorified through it.'\" — John 11:4 (NIV)"
    },
    "pregunta": {
      "es": "Cuando pasamos por una prueba, ¿le hablamos a Dios desde lo que creemos merecer o desde su amor por nosotros? Y si hoy alguien nos preguntara a dónde vamos cuando muramos, ¿podríamos responder con seguridad?",
      "en": "When we go through a trial, do we come to God based on what we think we deserve, or based on His love for us? And if someone asked us today where we will go when we die, could we answer with confidence?"
    },
    "oracion": {
      "es": "Padre, gracias porque nos amas tanto que enviaste a Jesús a morir por nuestros pecados y lo levantaste de los muertos. Merecíamos la muerte y nos diste perdón y vida. Te entregamos nuestras enfermedades, tristezas y preocupaciones, y confiamos en que todo nos ayudará a bien. Glorifícate en nuestra familia, quita todo temor y úsanos para llevar tu amor a otros. En el nombre de Jesús, amén.",
      "en": "Father, thank You for loving us so much that You sent Jesus to die for our sins and raised Him from the dead. We deserved death, and You gave us forgiveness and life. We give You our sicknesses, sadness and worries, and we trust that all things will work together for our good. Be glorified in our family, take away all fear, and use us to bring Your love to others. In Jesus' name, amen."
    }
  },
  {
    "video": "https://www.youtube.com/watch?v=88BTeeJkBbc",
    "fecha": {
      "es": "18 de octubre de 2026",
      "en": "October 18, 2026"
    },
    "titulo": {
      "es": "Creer, en los desiertos",
      "en": "Believing, in the deserts"
    },
    "serie": {
      "es": "Serie: Juan · Pr. Mario Ferro y Nelly Moreno",
      "en": "Series: John · Pastors Mario Ferro & Nelly Moreno"
    },
    "pasaje": {
      "es": "Juan 10:31-42",
      "en": "John 10:31-42"
    },
    "idea": {
      "es": "Los cristianos llaman \"desierto\" a los tiempos de prueba: sequedad, soledad y falta. Rechazado en Jerusalén, Jesús se fue al otro lado del Jordán, a la zona desértica donde Juan bautizaba, \"y muchos creyeron en él allí\" (v. 42). Muchas veces la fe nace en el desierto, no en la abundancia.",
      "en": "Christians call times of trial a \"desert\": dryness, loneliness and need. Rejected in Jerusalem, Jesus went across the Jordan to the desert area where John had baptized, \"and many believed in him there\" (v. 42). Faith is often born in the desert, not in abundance."
    },
    "puntos": {
      "es": [
        "Las obras hablan: \"¿Por cuál buena obra me apedreáis?\" No lo rechazaron por sus obras, sino porque decía ser Dios. Juan muestra que Jesús es Dios: \"el Padre está en mí, y yo en el Padre\" (v. 38).",
        "Fe real, no religiosidad: religioso es quien sabe lo bueno pero no lo vive. Que nuestro \"estoy orando por ti\" sea verdad.",
        "En el desierto no hubo milagros, solo fe. En la prueba no necesitas frases bonitas: necesitas que Dios te hable por su Palabra. Búscalo hasta que te hable.",
        "El desierto no es un mal lugar: en la abundancia el ego crece y olvidamos a Dios; en la necesidad Él nos alcanza. (El pastor contó cómo un ayuno lo acercó a Dios, y aclaró que no es un consejo médico.)",
        "Cuando no tengas ganas, adora: el temor y la angustia no se vencen solo con la mente, sino espiritualmente, con la Palabra, la oración y la adoración."
      ],
      "en": [
        "Works speak: \"For which good work do you stone me?\" They rejected Him not for His works but because He claimed to be God. John shows that Jesus is God: \"the Father is in me, and I in the Father\" (v. 38).",
        "Real faith, not religiosity: a religious person knows what is right but doesn't live it. Let our \"I'm praying for you\" be true.",
        "In the desert there were no miracles, only faith. In a trial you don't need nice phrases: you need God to speak to you through His Word. Seek Him until He speaks.",
        "The desert is not a bad place: in abundance our ego grows and we forget God; in need He reaches us. (The pastor shared how a fast drew him close to God, and noted it is not medical advice.)",
        "When you don't feel like it, worship: fear and anguish aren't overcome by the mind alone but spiritually, through the Word, prayer and worship."
      ]
    },
    "versiculo": {
      "es": "\"Bendice, alma mía, a Jehová, y bendiga todo mi ser su santo nombre.\" — Salmo 103:1",
      "en": "\"Praise the Lord, my soul; all my inmost being, praise his holy name.\" — Psalm 103:1"
    },
    "pregunta": {
      "es": "¿Cuál es tu desierto hoy, y qué crees que Dios te quiere decir allí?",
      "en": "What is your desert today, and what do you think God wants to tell you there?"
    },
    "oracion": {
      "es": "Espíritu Santo, lléname. Sé que estoy en el desierto. Háblame, consuélame y dame de tu Palabra.",
      "en": "Holy Spirit, fill me. I know I'm in the desert. Speak to me, comfort me and give me your Word."
    }
  },
  {
    "video": "https://www.youtube.com/watch?v=SvftXoSa8Qs",
    "fecha": {
      "es": "10 de octubre de 2026",
      "en": "October 10, 2026"
    },
    "titulo": {
      "es": "Las fiestas",
      "en": "The Feasts"
    },
    "serie": {
      "es": "Serie: Juan · Pr. Mario Ferro y Nelly Moreno",
      "en": "Series: John · Pastors Mario Ferro & Nelly Moreno"
    },
    "pasaje": {
      "es": "Juan 10:22-30",
      "en": "John 10:22-30"
    },
    "idea": {
      "es": "Jesús fue al templo durante la fiesta de la Dedicación. Era invierno, y ese invierno también representaba el momento espiritual más bajo de Israel. Aunque pasemos por temporadas frías o sintamos que Dios guarda silencio, nada puede arrebatar a las ovejas de Cristo de la mano del Padre. Fuimos creados para adorarle en espíritu y en verdad.",
      "en": "Jesus went to the temple during the Feast of Dedication. It was winter, and that winter also pictured Israel's lowest spiritual moment. Even when we go through cold seasons or feel that God is silent, nothing can snatch Christ's sheep out of the Father's hand. We were created to worship Him in spirit and in truth."
    },
    "puntos": {
      "es": [
        "La fiesta de la Dedicación (Janucá) no está en la ley de Moisés. Recuerda cuando el templo, profanado con sangre de cerdos, fue consagrado otra vez a Dios. Que Jesús asistiera muestra que él participaba en todo lo que fuera adoración verdadera.",
        "Todos nacimos para adorar a algo o a alguien. El enemigo nos distrae con otras cosas para adorar: equipos, cantantes, dinero o la religión. Llegar temprano a la alabanza y unirnos a la iglesia muestra que entendimos para qué vinimos al mundo.",
        "Entre el Antiguo y el Nuevo Testamento hay una sola página, pero representa 400 años de 'silencio de Dios'. En ese tiempo surgieron los fariseos y los saduceos, y los Macabeos recuperaron el templo con fuerza humana. Aun en ese silencio, Dios seguía trabajando.",
        "'Era invierno': la vida cristiana es como una montaña rusa. A veces estamos llenos de fuego y otras veces abatidos, tristes o sintiendo a Dios lejos. Esas emociones van y vienen.",
        "Jesús dijo que sus ovejas oyen su voz, que les da vida eterna y que nadie las arrebatará de su mano, porque él y el Padre son uno. Si Dios te escogió, eres especial en Cristo. Camina seguro de quién eres en él."
      ],
      "en": [
        "The Feast of Dedication (Hanukkah) is not in the Law of Moses. It remembers when the temple, defiled with pigs' blood, was dedicated to God again. Jesus' attendance shows that He took part in everything that was true worship.",
        "We were all born to worship something or someone. The enemy distracts us with other things to worship: sports teams, singers, money or religion. Arriving early to praise and joining the church shows we understand why we came into the world.",
        "Between the Old and New Testaments there is just one page, but it stands for 400 years of 'God's silence.' During that time the Pharisees and Sadducees arose, and the Maccabees took back the temple by human strength. Even in that silence, God was still at work.",
        "'It was winter': the Christian life is like a roller coaster. Sometimes we are full of fire, and other times we are discouraged, sad or feel that God is far away. Those feelings come and go.",
        "Jesus said His sheep hear His voice, that He gives them eternal life, and that no one will snatch them out of His hand, because He and the Father are one. If God chose you, you are special in Christ. Walk confidently in who you are in Him."
      ]
    },
    "versiculo": {
      "es": "\"Mis ovejas oyen mi voz, y yo las conozco, y me siguen, y yo les doy vida eterna; y no perecerán jamás, ni nadie las arrebatará de mi mano.\" — Juan 10:27-28",
      "en": "\"My sheep listen to my voice; I know them, and they follow me. I give them eternal life, and they shall never perish; no one will snatch them out of my hand.\" — John 10:27-28"
    },
    "pregunta": {
      "es": "¿Hoy estás en una temporada de 'invierno' o llena de fuego con Dios? ¿Cómo te ayuda saber que nadie puede arrebatarte de su mano?",
      "en": "Are you in a 'winter' season or a season full of fire with God right now? How does it help you to know that no one can snatch you out of His hand?"
    },
    "oracion": {
      "es": "Padre, gracias por escogernos y llamarnos tus ovejas. Ayúdanos a oír tu voz y a adorarte en espíritu y en verdad, en los días de fuego y también en los de invierno. Gracias porque nada nos puede arrebatar de tu mano. Enséñanos a caminar seguros de quiénes somos en Cristo. En el nombre de Jesús, amén.",
      "en": "Father, thank You for choosing us and calling us Your sheep. Help us hear Your voice and worship You in spirit and in truth, on the days full of fire and also in winter. Thank You that nothing can snatch us out of Your hand. Teach us to walk confidently in who we are in Christ. In Jesus' name, amen."
    }
  }
];
