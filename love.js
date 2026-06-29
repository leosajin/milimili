const blk_pitn = {
        block1: [[0, 1], [0, 0], [-1, 0], [-1, -1]],
        block2: [[0, 1], [0, 0], [-1, 0], [0, -1]],
        block3: [[-1, 1], [0, 0], [-1, 0], [-1, -1]],
        block4: [[0, 1], [0, 0], [-1, 0], [-1, -1]],
        block5: [[-1, 1], [0, 0], [-1, 0], [0, -1]],
        block6: [[0, -1], [0, 0], [-1, 0], [1, -1]],
        block7: [[-1, -1], [0, 0], [-1, 0], [1, 0]],
        block8: [[-1, 1], [0, 0], [-1, 0], [-1, -1]],
        block9: [[0, -1], [0, 0], [-1, 0], [1, 0]],
        block10: [[-1, 1], [0, 0], [-1, 0], [1, 0]],
        block11: [[2, 0], [0, 0], [-1, 0], [1, 0]],
        block12: [[0, 1], [0, 0], [-1, 0], [0, -1]],
        block13: [[0, 1], [0, 0], [-1, 0], [-1, -1]],
        block14: [[1, 1], [0, 0], [-1, 0], [1, 0]],
        block15: [[1, -1], [0, 0], [-1, 0], [1, 0]],
        block16: [[-1, -1], [0, 0], [-1, 0], [1, 0]],
        block17: [[0, 1], [0, 0], [-1, 0], [0, -1]],
        block18: [[0, 1], [0, 0], [-1, 0], [-1, -1]],
        block19: [[0, -1], [0, 0], [-1, 0], [1, 0]],
        block20: [[1, -1], [0, 0], [-1, 0], [1, 0]],
        block21: [[0, 1], [0, 0], [-1, 0], [-1, -1]],
        block22: [[1, 1], [0, 0], [-1, 0], [1, 0]],
        block23: [[0, 2], [0, 0], [0, -1], [0, 1]]
    },
    offset_pitn = {
        block1: [5, 3],
        block2: [5, 1],
        block3: [3, 4],
        block4: [3, 2],
        block5: [3, -1],
        block6: [2, 5],
        block7: [2, 1],
        block8: [1, -1],
        block9: [1, -3],
        block10: [1, 2],
        block11: [0, 3],
        block12: [0, 0],
        block13: [-1, -4],
        block14: [0, -2],
        block15: [-2, 4],
        block16: [-2, 2],
        block17: [-2, 0],
        block18: [-3, -2],
        block19: [-4, 0],
        block20: [-3, 5],
        block21: [-5, 3],
        block22: [-4, 1],
        block23: [-6, 1]
    };

const HEART_START_DELAY = 6500;
const HEART_BUILD_SPEED = 135;
const HEART_RISE_SPEED = 3;

let blocks = document.getElementsByClassName("block"),
    block = blocks[0],
    love = document.getElementsByClassName("love")[0],
    timer = null,
    index = 0,
    clone_block;

block.style.top = "50%";
block.style.left = "50%";
block.style.margin = "-20px 0 0 -20px";

let block_left = 0,
    block_top = 0;

function rememberBlockPosition() {
    block_left = parseFloat(window.getComputedStyle(block, null).left.slice(0, -2));
    block_top = parseFloat(window.getComputedStyle(block, null).top.slice(0, -2));
}

function Next() {
    if (++index >= 24) {
        clearInterval(timer);
        Rise();
        return;
    }

    block.style.visibility = "visible";

    block.style.left = block_left + 40 * offset_pitn["block" + index][0] + "px";
    block.style.top = block_top - 40 * offset_pitn["block" + index][1] + "px";
    for (let i = 0; i < block.children.length; i++) {
        block.children[i].style.left = blk_pitn["block" + index][i][0] * -40 + "px";
        block.children[i].style.top = blk_pitn["block" + index][i][1] * -40 + "px";
    }

    clone_block = block.cloneNode(true);
    love.appendChild(clone_block);

    if (love.children.length >= 24) {
        blocks[blocks.length - 1].children[2].style.display = "none";
        block.style.display = "none";
    }
}

function Rise() {
    let timer2 = null,
        distance = 0;
    const target = 120;

    let love_top = parseFloat(window.getComputedStyle(love, null).top.slice(0, -2));

    timer2 = setInterval(() => {
        distance += HEART_RISE_SPEED;
        if (distance >= target) {
            clearInterval(timer2);
            showLoveMessage();
        }

        love.style.top = (love_top - distance) + "px";

    }, 16);
}

function startLoveAnimation() {
    rememberBlockPosition();

    setTimeout(() => {
        timer = setInterval(() => {
            Next();
        }, HEART_BUILD_SPEED);
    }, HEART_START_DELAY);
}

const questions = [
    {
        "title": "Малюсенький секрет 🎀",
        "text": "Тут в конце спрятан малюсенький, но очень прикольный сюрприз. Чтобы открыть его, нужно пройти небольшой квест. ✨",
        "buttons": [
            {
                "text": "Я готова! ✨",
                "type": "primary",
                "action": "next"
            },
            {
                "text": "Что же там такого? 👀",
                "type": "secondary",
                "action": "next"
            }
        ]
    },
    {
        "title": "Серьезный вопрос 😍",
        "text": "И так, первый серьёзный вопрос: ты в курсе, что сегодня перед  экраном самая красивая девушка в мире? 😍",
        "buttons": [
            {
                "text": "В курсе 😌",
                "type": "primary",
                "action": "next"
            },
            {
                "text": "Не спорю) 😉",
                "type": "secondary",
                "action": "next"
            }
        ]
    },
    {
        "title": "Тихонько начинаем 🙂",
        "text": "Это не тест и не проверка. Это просто маленькая штука, чтобы ты улыбнулась и подумала: «ну он опять этот чел что-то придумал» 🙂",
        "buttons": [
            {
                "text": "Хорошо, улыбаюсь 🙂",
                "type": "primary",
                "action": "next"
            },
            {
                "text": "Ну посмотрим 😌",
                "type": "secondary",
                "action": "next"
            }
        ]
    },
    {
        "title": "Настроение квеста ✨",
        "text": "Задача простая: чуть-чуть посмеяться, получить несколько заслуженных комплиментов и дойти до того самого малюсенького сюрприза. 🥰",
        "buttons": [
            {
                "text": "Звучит хорошо 🥰",
                "type": "primary",
                "action": "next"
            },
            {
                "text": "Комплименты принимаются 😄",
                "type": "secondary",
                "action": "next"
            }
        ]
    },
    {
        "title": "Улыбка замечена 😊",
        "text": "Если ты уже улыбнулась хотя бы на миллиметр — значит, план работает. Если нет, будем стараться сильнее. 😊",
        "buttons": [
            {
                "text": "Уже улыбнулась) 😊",
                "type": "primary",
                "action": "next"
            },
            {
                "text": "Ну попробуйте 😏",
                "type": "secondary",
                "action": "next"
            }
        ]
    },
    {
        "title": "Официально неофициально 🙃",
        "text": "Если этот квест начался слишком внезапно, то всё по плану. Самые милые штуки должны появляться неожиданно — как мои мысли о тебе каждые пять минут. 🙃",
        "buttons": [
            {
                "text": "Принимается 🙃",
                "type": "primary",
                "action": "next"
            },
            {
                "text": "Внезапно, но мило 🥰",
                "type": "secondary",
                "action": "next"
            }
        ]
    },
    {
        "title": "Предупреждение о милоте 🥰",
        "text": "Дальше могут быть комплименты, глупые улыбки и желание сказать «ну ты чегооо». Всё нормально, это запланировано. 😄",
        "buttons": [
            {
                "text": "Ладно, продолжаем 😄",
                "type": "primary",
                "action": "next"
            },
            {
                "text": "Я уже подозреваю 🤭",
                "type": "secondary",
                "action": "next"
            }
        ]
    },
    {
        "title": "Просто крутышка 😌",
        "text": "Согласна ли ты с тем что ты самая лучшая и просто невероятная крутышка? И не вздумай нажать \"Нет\" ❤️",
        "buttons": [
            {
                "text": "Согласна ❤️",
                "type": "primary",
                "action": "next"
            },
            {
                "text": "Нет",
                "type": "secondary runaway",
                "action": "runaway"
            }
        ]
    },
    {
        "title": "Кнопка испугалась 🏃‍♀️",
        "text": "Видишь? Даже кнопка ‘нет’ понимает, что от такого прекрасного человека как ты, убегать безопаснее, чем спорить. 😄",
        "buttons": [
            {
                "text": "Она правильно сделала 😄",
                "type": "primary",
                "action": "next"
            },
            {
                "text": "Я её почти поймала 😄",
                "type": "secondary",
                "action": "next"
            }
        ]
    },
    {
        "title": "Комплимент без споров 💖",
        "text": "У тебя есть такое качество: ты можешь просто появиться в мыслях — и день уже становится лучше. И спорить с этим нельзя, потому что это правда. 💖",
        "buttons": [
            {
                "text": "Это мило 💖",
                "type": "primary",
                "action": "next"
            },
            {
                "text": "Не ври 😄",
                "type": "secondary runaway",
                "action": "runaway"
            }
        ]
    },
    {
        "title": "Секретик прячется 🎁",
        "text": "Сюрприз пока сидит в уголке, мнёт бантик и очень надеется понравиться ли он моей самой любимой девочке. 🎀",
        "buttons": [
            {
                "text": "Теперь интересно 👀",
                "type": "primary",
                "action": "next"
            },
            {
                "text": "Пусть не боится 🥹",
                "type": "secondary",
                "action": "next"
            }
        ]
    },
    {
        "title": "Проверка улыбки 🙂",
        "text": "Скажи честно: ты сейчас улыбаешься или делаешь серьёзное лицо, что типо нет? 🤭",
        "buttons": [
            {
                "text": "Улыбаюсь 😊",
                "type": "primary",
                "action": "next"
            },
            {
                "text": "Делаю вид, что нет 🤭",
                "type": "secondary",
                "action": "next"
            }
        ]
    },
    {
        "title": "Мы все видим 😄",
        "text": "Если ты выбрала ‘делаю вид’, то знай: не осуждаем. Просто добавим ещё один комплимент в очередь. 😄",
        "buttons": [
            {
                "text": "Добавляй 😄",
                "type": "primary",
                "action": "next"
            },
            {
                "text": "Ну ладно 😄",
                "type": "secondary",
                "action": "next"
            }
        ]
    },
    {
        "title": "Самая лучшая ❤️",
        "text": "Ты не просто красивая. Ты из тех людей, рядом с которыми хочется быть лучше и счастливее. 🫶",
        "buttons": [
            {
                "text": "Красиво сказано 🥹",
                "type": "primary",
                "action": "next"
            },
            {
                "text": "Я немного смущаюсь 🤭",
                "type": "secondary",
                "action": "next"
            }
        ]
    },
    {
        "title": "Правило комплиментов 😌",
        "text": "Когда тебе говорят что-то хорошее, надо не спорить, а просто принять. Можно смущаться, но принять всё равно придётся 😄 😌",
        "buttons": [
            {
                "text": "Принимаю 😌",
                "type": "primary",
                "action": "next"
            },
            {
                "text": "Смущаюсь, но ладно 😌",
                "type": "secondary",
                "action": "next"
            }
        ]
    },
    {
        "title": "Маленький закон 🌍",
        "text": "Закон простой: если Даша улыбается — мир становится лучше. Если Даша не улыбается — срочно выдаём комплимент, обнимашку и что-нибудь вкусненькое. 🤗",
        "buttons": [
            {
                "text": "Закон принят ✅",
                "type": "primary",
                "action": "next"
            },
            {
                "text": "И вкусненькое тоже 🍬",
                "type": "secondary",
                "action": "next"
            }
        ]
    },
    {
        "title": "Мини-опрос 🍭",
        "text": "Что сильнее поднимает настроение: вкусняшка, хорошая песня или твоё сообщение? Подсказка: третий вариант подозрительно сильный. 🍭",
        "buttons": [
            {
                "text": "Моё сообщение 💌",
                "type": "primary",
                "action": "next"
            },
            {
                "text": "Вкусняшка тоже ничего 🍭",
                "type": "secondary",
                "action": "next"
            }
        ]
    },
    {
        "title": "Справедливо ☀️",
        "text": "Вкусняшку уважаем, но твоё ‘Доброе утро’ в тысячу раз лучше любой вкусняшки и песни. Это нечестное преимущество, но очень приятное. ☀️",
        "buttons": [
            {
                "text": "Принимаю преимущество 😌",
                "type": "primary",
                "action": "next"
            },
            {
                "text": "Я так и знала 😌",
                "type": "secondary",
                "action": "next"
            }
        ]
    },
    {
        "title": "Сюрприз репетирует 🎁",
        "text": "Финал уже где-то рядом репетирует выход. Не огромный, зато сделан с мыслью: «лишь бы Даша улыбнулась» ❤️",
        "buttons": [
            {
                "text": "Я жду 🎁",
                "type": "primary",
                "action": "next"
            },
            {
                "text": "Ну где же он? 👀",
                "type": "secondary",
                "action": "next"
            }
        ]
    },
    {
        "title": "Маленькое признание 🫶",
        "text": "Знаешь, мне нравится не только как ты выглядишь. Мне нравится, как ты смеёшься, рассказываешь истории, возмущаешься и превращаешь обычный день в мой любимый. 🥰",
        "buttons": [
            {
                "text": "Вот это мило 🥰",
                "type": "primary",
                "action": "next"
            },
            {
                "text": "Я немного смущаюсь 🤭",
                "type": "secondary",
                "action": "next"
            }
        ]
    },
    {
        "title": "Медаль за нажатия 🏅",
        "text": "За каждое милое нажатие тебе выдаётся воображаемая медаль. За это — с бантиком и надписью «принцесска». 🎀",
        "buttons": [
            {
                "text": "Где моя медаль? 🏅",
                "type": "primary",
                "action": "next"
            },
            {
                "text": "Хочу с бантиком 🎀",
                "type": "secondary",
                "action": "next"
            }
        ]
    },
    {
        "title": "Награда без пафоса 🤗",
        "text": "За прохождение этой милой штуки тебе полагается не медаль, а кое-что лучше: бесконечное количество обнимашек при первой возможности. 🤗",
        "buttons": [
            {
                "text": "Обнимашки беру 🤗",
                "type": "primary",
                "action": "next"
            },
            {
                "text": "И побольше 🤗",
                "type": "secondary",
                "action": "next"
            }
        ]
    },
    {
        "title": "Вопрос без права на «нет» 😍",
        "text": "Дашуль, признаёшь, что ты самая милая, самая красивая и вообще опасно прекрасная девочка, из-за которой я улыбаюсь как дурачок? 😍",
        "buttons": [
            {
                "text": "Да, очень 😍",
                "type": "primary",
                "action": "next"
            },
            {
                "text": "Нет",
                "type": "secondary runaway",
                "action": "runaway"
            }
        ]
    },
    {
        "title": "Она опять убежала 🏃‍♀️",
        "text": "Вот видишь, даже кнопка поняла: спорить с тобой бесполезно. Особенно когда ты такая красивая и ещё чуть-чуть вредная 😄",
        "buttons": [
            {
                "text": "Правильно сделала 😄",
                "type": "primary",
                "action": "next"
            },
            {
                "text": "Почти поймала 😄",
                "type": "secondary",
                "action": "next"
            }
        ]
    },
    {
        "title": "Теплее-теплее ✨",
        "text": "Сюрприз всё ближе. Он светится примерно как я, когда вижу твоё сообщение, кружок или голосовое и сразу становлюсь счастливее. ✨",
        "buttons": [
            {
                "text": "Это мило 🥹",
                "type": "primary",
                "action": "next"
            },
            {
                "text": "Магия? ✨",
                "type": "secondary",
                "action": "next"
            }
        ]
    },
    {
        "title": "Без споров 💗",
        "text": "Я знаю, ты можешь смущаться и делать вид, что ничего особенного, но для меня ты правда особенная. Очень. 💗",
        "buttons": [
            {
                "text": "Ладно, верю 💗",
                "type": "primary",
                "action": "next"
            },
            {
                "text": "Я смущаюсь 🤭",
                "type": "secondary",
                "action": "next"
            }
        ]
    },
    {
        "title": "Сложный вопросик 🥹",
        "text": "Что сильнее меня обезоруживает: твоя улыбка, твой смех или кружок, после которого я сижу с самым глупым счастливым лицом? 🥹",
        "buttons": [
            {
                "text": "Моя улыбка 😊",
                "type": "primary",
                "action": "next"
            },
            {
                "text": "Кружок, конечно 🎥",
                "type": "secondary",
                "action": "next"
            }
        ]
    },
    {
        "title": "Ответ очевиден 😌",
        "text": "Правильный ответ: всё сразу. Улыбка — опасно, смех — очень опасно, кружки — вообще беспроиграшный вариант. 😌",
        "buttons": [
            {
                "text": "Я магия 😌",
                "type": "primary",
                "action": "next"
            },
            {
                "text": "Ну да, есть такое 😌",
                "type": "secondary",
                "action": "next"
            }
        ]
    },
    {
        "title": "Без спойлеров 🎬",
        "text": "Если бы это был сериал, ты бы уже наверняка хотела узнать финал. Но спойлеры запрещены. Да, даже если очень хочется 😄",
        "buttons": [
            {
                "text": "Ладно, терплю 🤐",
                "type": "primary",
                "action": "next"
            },
            {
                "text": "Я бы всё равно узнала 😄",
                "type": "secondary",
                "action": "next"
            }
        ]
    },
    {
        "title": "Тихий комплимент 🫶",
        "text": "Ты умеешь быть такой, о ком хочется заботиться, радовать и придумывать вот такие странные, но милые штуки. 🫶",
        "buttons": [
            {
                "text": "Это трогательно 🫶",
                "type": "primary",
                "action": "next"
            },
            {
                "text": "Да всеее! 😄",
                "type": "secondary",
                "action": "next"
            }
        ]
    },
    {
        "title": "Маленькая записка 💌",
        "text": "Если бы я мог сейчас подложить тебе записочку, там было бы: «Даша, ты самая-самая. И да, это не обсуждается». 💌",
        "buttons": [
            {
                "text": "Забираю записку 💌",
                "type": "primary",
                "action": "next"
            },
            {
                "text": "Очень мило 🥹",
                "type": "secondary",
                "action": "next"
            }
        ]
    },
    {
        "title": "Сюрприз подмигнул 😉",
        "text": "Сюрприз уже выглянул из-за угла, подмигнул и спрятался обратно. Видимо, волнуется перед самой красивой зрительницей. 😉",
        "buttons": [
            {
                "text": "Пусть не прячется 🎁",
                "type": "primary",
                "action": "next"
            },
            {
                "text": "Я уже жду 👀",
                "type": "secondary",
                "action": "next"
            }
        ]
    },
    {
        "title": "Почти у цели 🎀",
        "text": "Осталось совсем чуть-чуть. Сюрприз уже стоит за дверью, поправляет бантик и ждёт, когда самая любимая девочка дойдёт до финала. 🎁",
        "buttons": [
            {
                "text": "Иду дальше 🚶‍♀️",
                "type": "primary",
                "action": "next"
            },
            {
                "text": "Почти дошла 🎀",
                "type": "secondary",
                "action": "next"
            }
        ]
    },
    {
        "title": "Проверка смущения 🤭",
        "text": "Только честно: ты ведь совсем не смущаешься, когда я говорю, что ты моя самая красивая, самая милая и самая любимая девочка? 🤭",
        "buttons": [
            {
                "text": "Смущаюсь чуть-чуть 🤭",
                "type": "primary",
                "action": "next"
            },
            {
                "text": "Нет",
                "type": "secondary runaway",
                "action": "runaway"
            }
        ]
    },
    {
        "title": "Опять не нажимается 🏃‍♀️",
        "text": "Кажется, кнопка «нет» сама решила сбежать. Правильно сделала: спорить с тем, что ты самая красивая и любимая, было бы очень опасно 😄",
        "buttons": [
            {
                "text": "Она правильно сделала 😄",
                "type": "primary",
                "action": "next"
            },
            {
                "text": "Хитрая кнопка 😄",
                "type": "secondary",
                "action": "next"
            }
        ]
    },
    {
        "title": "Бантик поправлен 🎀",
        "text": "Финал уже поправил бантик, глубоко вдохнул и сделал вид, что он совсем не волнуется. Но мы-то видим 😄 🎀",
        "buttons": [
            {
                "text": "Пусть выходит 🎀",
                "type": "primary",
                "action": "next"
            },
            {
                "text": "Я готова ✨",
                "type": "secondary",
                "action": "next"
            }
        ]
    },
    {
        "title": "Просто чтобы ты улыбнулась 🥰",
        "text": "Я правда хотел сделать маленькую глупенькую милоту. Не идеальную, не серьёзную, а такую, чтобы тебе стало приятно и смешно. 🥰",
        "buttons": [
            {
                "text": "Получается 🥰",
                "type": "primary",
                "action": "next"
            },
            {
                "text": "Глупенько, но мило 🥰",
                "type": "secondary",
                "action": "next"
            }
        ]
    },
    {
        "title": "Момент только для тебя 😊",
        "text": "Представь себе такую ситуацию: ты читаешь, улыбаешься, а я где-то радуюсь, потому что смог сделать тебе чуточку приятнее. 😊",
        "buttons": [
            {
                "text": "Это очень мило 😊",
                "type": "primary",
                "action": "next"
            },
            {
                "text": "Я улыбаюсь 😊",
                "type": "secondary",
                "action": "next"
            }
        ]
    },
    {
        "title": "Немножко врединка 😈",
        "text": "Кстати, отдельный пункт: ты можешь быть вредненькой, кусачей и всё равно самой любимой. Это твоя суперсила. 😈",
        "buttons": [
            {
                "text": "Я суперсила 😌",
                "type": "primary",
                "action": "next"
            },
            {
                "text": "Кусать разрешено? 😈",
                "type": "secondary",
                "action": "next"
            }
        ]
    },
    {
        "title": "Финал за дверью 🚪",
        "text": "Финал уже стоит за дверью и шепчет: «ну можно я уже?» Ещё чуть-чуть, Даша почти дошла. 🚪",
        "buttons": [
            {
                "text": "Пусть ждёт ⏳",
                "type": "primary",
                "action": "next"
            },
            {
                "text": "Я его слышу 👂",
                "type": "secondary",
                "action": "next"
            }
        ]
    },
    {
        "title": "Перед самым финалом ❤️",
        "text": "Надо сделать важную паузу и напомнить: всё это не просто так. Это потому что ты очень важная для меня, и мне хотелось подарить тебе маленькую улыбку. ❤️",
        "buttons": [
            {
                "text": "Улыбка подарена 😊",
                "type": "primary",
                "action": "next"
            },
            {
                "text": "Мне приятно 🥰",
                "type": "secondary",
                "action": "next"
            }
        ]
    },
    {
        "title": "Почти дошла 🥹",
        "text": "Осталось совсем чуть-чуть. Я уже представляю, как ты читаешь это и думаешь: «ну что он опять придумал…», но всё равно улыбаешься. 🥹",
        "buttons": [
            {
                "text": "Да, улыбаюсь 😊",
                "type": "primary",
                "action": "next"
            },
            {
                "text": "Так и было 😄",
                "type": "secondary",
                "action": "next"
            }
        ]
    },
    {
        "title": "Последний шаг перед сюрпризом 🎁",
        "text": "Последняя проверка перед финалом: хочешь открыть то, что я сделал специально для тебя, чтобы ты улыбнулась? Только не нажимай \"Нет\". 🎁",
        "buttons": [
            {
                "text": "Да, показывай 🎁",
                "type": "primary",
                "action": "next"
            },
            {
                "text": "Нет",
                "type": "secondary runaway",
                "action": "runaway"
            }
        ]
    },
    {
        "title": "Кнопка всё поняла 🏃‍♀️",
        "text": "Ну вот, кнопка «нет» опять сбежала, потому что сама поняла: от сюрприза для Дашули отказаться невозможно. 😄",
        "buttons": [
            {
                "text": "Ладно, невозможно 😄",
                "type": "primary",
                "action": "next"
            },
            {
                "text": "Она всё поняла 😄",
                "type": "secondary",
                "action": "next"
            }
        ]
    },
    {
        "title": "Улыбка перед финалом 😊",
        "text": "Перед финалом нужна улыбка. Можно маленькую, можно большую, можно такую, будто «я не хотела, оно само получилось». 😊",
        "buttons": [
            {
                "text": "Улыбнулась 😊",
                "type": "primary",
                "action": "next"
            },
            {
                "text": "Само получилось 😄",
                "type": "secondary",
                "action": "next"
            }
        ]
    },
    {
        "title": "Он очень старался 🎀",
        "text": "Сюрприз шепчет: «а вдруг ей  не понравится?» Я думаю, понравится. Потому что он сделан для самой любимой. 🥺",
        "buttons": [
            {
                "text": "Мне уже нравится 🥹",
                "type": "primary",
                "action": "next"
            },
            {
                "text": "Пусть выходит смелее 🎀",
                "type": "secondary",
                "action": "next"
            }
        ]
    },
    {
        "title": "Финальный комплимент ❤️",
        "text": "Перед самым сюрпризом нужно сказать главное: ты невероятная. Красивая, милая, смешная, и самая любимая. ❤️",
        "buttons": [
            {
                "text": "Я запомню ❤️",
                "type": "primary",
                "action": "next"
            },
            {
                "text": "Ну всё, я улыбаюсь 😊",
                "type": "secondary",
                "action": "next"
            }
        ]
    },
    {
        "title": "Секрет почти открыт 🎁",
        "text": "Малюсенький сюрприз уже где-то там за кулисами. Он не огромный, но сделан специально для тебя — а значит, важный. 🎁",
        "buttons": [
            {
                "text": "Это мило 🥰",
                "type": "primary",
                "action": "next"
            },
            {
                "text": "Я готова 🎁",
                "type": "secondary",
                "action": "next"
            }
        ]
    },
    {
        "title": "Остался один шаг ✨",
        "text": "Сейчас будет тот самый момент, ради которого мы так старались шутить, вредничать и делать тебе комплименты. ✨",
        "buttons": [
            {
                "text": "Давай уже ✨",
                "type": "primary",
                "action": "next"
            },
            {
                "text": "Может не надоо",
                "type": "secondary runaway",
                "action": "runaway"
            }
        ]
    },
    {
        "title": "Открываем? ❤️",
        "text": "Готова увидеть маленький, смешной, милый и очень тёплый сюрприз, который был сделан только для тебя? ❤️",
        "buttons": [
            {
                "text": "Да ❤️",
                "type": "primary",
                "action": "finish"
            },
            {
                "text": "Я улыбаюсь, открывай 😊",
                "type": "secondary",
                "action": "finish"
            }
        ]
    }
];

const introCard = document.getElementById("introCard"),
    questionTitle = document.getElementById("questionTitle"),
    questionText = document.getElementById("questionText"),
    answerRow = document.getElementById("answerRow"),
    audio = document.getElementById("audios"),
    stageScale = document.getElementById("stageScale"),
    stageViewport = document.getElementById("stageViewport"),
    animationFrame = document.getElementById("animationFrame"),
    loveMessage = document.getElementById("loveMessage"),
    progressFill = document.getElementById("progressFill"),
    progressText = document.getElementById("progressText");

let currentQuestion = 0,
    animationWasStarted = false;

function renderQuestion() {
    const question = questions[currentQuestion];
    questionTitle.textContent = question.title;
    questionText.textContent = question.text;
    answerRow.innerHTML = "";

    const progressPercent = ((currentQuestion + 1) / questions.length) * 100;
    progressFill.style.width = progressPercent + "%";
    if (progressText) progressText.textContent = "";

    question.buttons.forEach((buttonData) => {
        const button = document.createElement("button");
        button.type = "button";
        button.className = "answer-btn " + buttonData.type;
        button.textContent = buttonData.text;
        button.dataset.action = buttonData.action;
        answerRow.appendChild(button);
    });
}

function moveRunawayButton(button) {
    const cardRect = introCard.getBoundingClientRect();
    const buttonRect = button.getBoundingClientRect();
    const maxX = Math.max(28, cardRect.width - buttonRect.width - 58);
    const maxY = Math.max(28, cardRect.height - buttonRect.height - 58);
    const randomX = Math.random() * maxX - maxX / 2;
    const randomY = Math.random() * maxY - maxY / 2;

    button.style.transform = `translate(${randomX}px, ${randomY}px) rotate(${Math.random() * 10 - 5}deg)`;
}

function showLoveMessage() {
    if (!loveMessage) return;
    loveMessage.classList.add("is-visible");
}

function finishIntro() {
    if (animationWasStarted) return;
    animationWasStarted = true;

    document.body.classList.add("animation-started");

    audio.play().catch(() => {
        // Браузер может запретить звук, если пользователь отключил автозапуск медиа.
    });

    updateStageScale();
    startLoveAnimation();
}

answerRow.addEventListener("click", (event) => {
    const button = event.target.closest("button");
    if (!button) return;

    const action = button.dataset.action;

    if (action === "next") {
        currentQuestion = Math.min(currentQuestion + 1, questions.length - 1);
        renderQuestion();
        return;
    }

    if (action === "finish") {
        finishIntro();
        return;
    }

    if (action === "runaway") {
        moveRunawayButton(button);
    }
});

answerRow.addEventListener("pointerover", (event) => {
    const button = event.target.closest(".runaway");
    if (button) moveRunawayButton(button);
});

function updateStageScale() {
    if (!stageScale || !stageViewport || !animationFrame) return;

    const frameStyles = window.getComputedStyle(animationFrame);
    const horizontalPadding = parseFloat(frameStyles.paddingLeft) + parseFloat(frameStyles.paddingRight);
    const verticalPadding = parseFloat(frameStyles.paddingTop) + parseFloat(frameStyles.paddingBottom) + 104;
    const availableWidth = Math.max(220, animationFrame.clientWidth - horizontalPadding);
    const availableHeight = Math.max(220, animationFrame.clientHeight - verticalPadding);

    const scale = Math.min(
        availableWidth / 860,
        availableHeight / 560,
        1
    );

    const finalScale = Math.max(scale, 0.28);
    stageScale.style.setProperty("--stage-scale", finalScale.toString());
    stageViewport.style.setProperty("--stage-scale", finalScale.toString());
}

window.addEventListener("resize", updateStageScale);
window.addEventListener("orientationchange", updateStageScale);

if (window.visualViewport) {
    window.visualViewport.addEventListener("resize", updateStageScale);
}

window.addEventListener("load", () => {
    renderQuestion();
    updateStageScale();
});
