// Персональные ссылки: ?for=<код>. Коды и названия компаний в репозитории не хранятся —
// здесь только хэш кода и зашифрованная карточка (её открывает сам код).
// Любой другой текст тоже работает: ?for=Acme&role=gd → обращение к «Acme».
// role: u | proto | gd | roblox | ai | qa | edu (u — универсальное резюме, QR с бумажного CV). games — id из arcade/data.js; td — категории разборов.
export const ROLES = {
  u: {
    ru: 'Универсальное резюме', en: 'Universal CV',
    cv: { ru: 'cv/Atrokhov_Arseniy_CV_Universal_RU.pdf', en: 'cv/Arseni_Atrokhov_AI_Game_Prototyper_EN.pdf' },
    games: ['digit-dash', 'twelve-second-heist', 'block-express', 'sticky-blob', 'nox', 'deep-contract'],
    focus: 'build',
  },
  proto: {
    ru: 'ИИ-прототипист игр', en: 'AI game prototyper',
    cv: { ru: 'cv/Atrokhov_Arseniy_HTML5_AI_Game_Developer_RU.pdf', en: 'cv/Arseni_Atrokhov_AI_Game_Prototyper_EN.pdf' },
    games: ['digit-dash', 'twelve-second-heist', 'sticky-blob', 'block-express', 'mishmash-run', 'deep-contract'],
    focus: 'build',
  },
  gd: {
    ru: 'Геймдизайнер', en: 'Game designer',
    cv: { ru: 'cv/Atrokhov_Arseniy_Game_Designer_RU.pdf', en: 'cv/Arseni_Atrokhov_AI_Game_Prototyper_EN.pdf' },
    games: ['twelve-second-heist', 'brambleforge', 'sticky-blob', 'deep-contract', 'nox', 'digit-dash'],
    focus: 'teardown',
  },
  roblox: {
    ru: 'Roblox-разработчик', en: 'Roblox developer',
    cv: { ru: 'cv/Atrokhov_Arseniy_Roblox_Developer_RU.pdf', en: 'cv/Arseni_Atrokhov_AI_Game_Prototyper_EN.pdf' },
    games: ['block-express', 'dig-a-monster', 'digit-dash', 'brambleforge', 'twelve-second-heist', 'sugar-siege'],
    focus: 'metrics',
  },
  ai: {
    ru: 'AI-разработчик', en: 'AI developer',
    cv: { ru: 'cv/Atrokhov_Arseniy_AI_Developer_RU.pdf', en: 'cv/Arseni_Atrokhov_AI_Game_Prototyper_EN.pdf' },
    games: ['hot-glass', 'twelve-second-heist', 'block-express', 'lab', 'digit-dash', 'nox'],
    focus: 'agents',
  },
  qa: {
    ru: 'Тестировщик игр и ИИ', en: 'Game and AI QA',
    cv: { ru: 'cv/Atrokhov_Arseniy_QA_RU.pdf', en: 'cv/Arseni_Atrokhov_AI_Game_Prototyper_EN.pdf' },
    games: ['twelve-second-heist', 'digit-dash', 'block-express', 'sticky-blob', 'cube-cutter', 'nox'],
    focus: 'playtest',
  },
  edu: {
    ru: 'Методист курсов программирования', en: 'Coding curriculum designer',
    cv: { ru: 'cv/Atrokhov_Arseniy_Methodist_RU.pdf', en: 'cv/Arseni_Atrokhov_AI_Game_Prototyper_EN.pdf' },
    games: ['nox', 'block-towers', 'twelve-second-heist', 'foggy-woods', 'digit-dash', 'pizza-in-perspective'],
    focus: 'spec',
  },
};

export const SEALED = {
 "980709d237c2e854": "8mNUuGyVkBz4j70GLeMAPM9w0TiRxSjtq+jQniGXOBiDKf+BGWkfupcXwwPiSK5j0iu1jmaPb8VpMDSGj4+ngtNySdVWz7VpDNsgSwLPRM0qnIQyHQJYMk6KOYUH0jpbv5JudfVDQduHD0qIkRoFsxEHK0P+V8VBSIqS6HWs8wVnPrYowU3IM2M057gDVCUlsB8v70iQBkxf/dUO8uRIplO3KRrQVwQHKcFK5gKSWS6pomeoG1LHz+5LK2ftVyks9h0rN7IZ/kiCLKvCswQfPVReQ9nQpsqwmV4HjTP1iEzApVZCrGTyOH4mqHeoiy1dnY5n1oLjRQA9lzQOlqrhlqVDMQIBpC/mutzhkCMqZrAT1+j2fSJ+nKCEYGBn/R60a4MGhMrJYQBGGrh/tNIT3pQfGKh0Waarlhvb1Y2HKakf5R3TNkBNO3L/vN1FhbWfF7WUqN3LJUuoaoi1oF9IFh30PxxvI4i9jdo0hKAHAGeoTCefVcZ7lA9hr0ISQD5bEZUxtEWl9WFS1SZFxRCeIUiUKQNyr94hhwIZprHt1TPteeLCtOj7EG6UFnU=",
 "8e24b2fc07ba0cce": "0IdEjWWlJrzdZT9IbTzKvuXwJvaRGbQinc3Mc6ah9L2MVEl7CfTBmjsrUgY/P9xwM2stLTgtHRMxY4asJ7nPExxwZGImAF8l4zuuqUugmGvc8baER+YZwHPmO/AwaywANhWOeQIacaqePYIDJBlEuoJx+C4GLlmjELe3EHVSVb3LYtwDz49IWeGuKN0H+7ziS7roHZ0DE1icIq/VyOZk7PCWtHJ5N8JYwlmA8b4tUa8urMifKMGRI2zgwLqaGoOrXkRXRAjMTeQYMfED0IGy2puD1q3crA1N56AEpy7/9N2D0GWrfxMI9LsGcEn74GvAxU4bj+l9AzuDvpwF09bH/qhGfkV2He9iSJ1M4vmu9hbEL+tiTHJHODRhD78O+V+MS8dR7+79v9SQvvgw9UZT9zUw1JBa/23UoHWFqlx5iqNBtMsvP3oERo4FwE0solwJfh8/Sq7jdueveWT7HPp+lzLoAgnrXStwNCVYPaPceeme1SP4A9xka+UEc5lxpZ+9",
 "43a160f0c2e29c72": "DlBARvdx/VPwrj+rcE30X7YaoQsCANFucX1Mz/1OFYwGxnTwB2lgd9gfGja3JxOEMpESC13H3CwRrVS2XGwJ/Y4U/3xQVt6ypdb8CxgyRAvE1+zxUqTuYPdhDGokBdODC8eAz5zOlEtFXLgJx1mWHhjf8BRWVB625F+nrlCYPvKeBH92BcyeVAua9pnOIfeyW+DP7ePYpCC4ud9fcaj5X7S1PUe/juHar8YsCBgwd/ttXyyvJDd3TplSKJs7aFG0/yjVG5DcKXasTXW3buIHv4+UpG/U+W3wlB20q/QVYawMa96FNpTNHHXgidvzrQRCQmkC8yhfJ0h6JaOyGwyGkN274ba1Vs3eoLUSGpn6+j7lP58hU823lK5dXlm+jpy3gSvagzdvzM99SqEia5U9DvFj4LfjTw==",
 "c99d332b610ba97d": "PD8g6nEK/AplkdOQsKYCvwNxKyhG3WfShHBftnBcjh8EGvHsYKMjTNIlMsLP3+vifPga181CwuPvs118MDjAm9JOnyFFcgmzKXbo4hGCsh34eHbPYWw/bh0dUzZUoNk4ZEkFg/beJcK3tcV3dWQY3cx9rq1noJ7QW04vGhOxW+w0o8vek4g1JQmQHFNHGBiRW+jRfoMmaDlfVsmiudLO495kgeNwcjOEu13SHe4o3pQds+lu6vB4W3QlR9QSqc7o3qaVXo0UefTASVPq6s8Ojfmm4JvYK7gqlAdkkC8vMS7g",
 "299acab1eae8e055": "5MSCn17Gdz5T/D2h2q3nJ9vNXv6jNBwq6edZfNb2t38RNkn6qXmmDpy+gmsJmDI6/RDWV9wGsHfY3oDtd9GzIcS2QMh29sPbh/wVrAAtJDsXdzNQdCEw6Qtx5tF+WDgoFULgujCkWNxtyzZE2GpcZdremVJkkDJiwHyrXrrc8AvH1Z10XR6O26UCHJO++c4HErCVfHs/dZ7FrZs1LnaKbWaVYMc/O1gFPf7w2+AACfoGRTZTKUNtJ1o2Mr4I9S1vQ8IqKvd+I+nIr2GB4CYDt8wSGCt+9sPxLyI2ufNVfp+oSg89Q6XCNP1c2374pwgfg+5STGEr0aqO+7kisUbZyFcJcDauyMK0epEPFCu/kz5qMN8k8pSzV9d4naY8AYPYsGAGuECi6ymD2iHvqZdbjR4k/Yq28tX/t8iVISy38f7pH0jtFYshS4g2krHN2cIfzU5a/XGibDvSkn7P3MzQpzHloyYLvQfvsrmaLkv62wEm7J+Z55sYRhcUiZukXooKFo68nby4jQrrYnrSY4BLSmL6+tw4ypU=",
 "d14a98cc8153b5ee": "/zLVX0EnItdwoY9o+CpSVY3V8wX8dRbHRDIAE90=",
 "cdbbf6f71e7ac3eb": "EoFpJgUs+HSDfFbaTKp0A/cmFGraQ5GWMVw/2bkPcGqSpMq1jmaQ2FHaqGSl1j60fYYqmtyRjK3XMmjHxqGjzRc5qWcBszkH6HuEY0bFvb6KGF96uuCuzcdB/MznjFThLcCMh66jwoXhZmivFt4jPp6sAdQKilthuIIBzbuJn18oAD2a3amnGU+9FwfU1r9prRd2C/2jFf4wHTwI8uEDOJyLJUuO2Ws7PPuQzAq7JbakiWBmhWvFAg3Eh4fcBizJAIk7udnjwIbo+apPd/G8zjy7/w==",
 "a019f46c5fa832c2": "3R/fZYgxZ/hRLoLwLAYxUGBd7VJeDCXiLKuNqlZOEAxFKOhkrw==",
 "72d8c2d97b4e436a": "2gGPgTj6FhvFUOO7CwbrUb7WUZbkclpKo9CVeZZvbw==",
 "c9b277beaebc14d0": "9Rl4dj42+77hbtJ9Sjpn3IwtzANcPgV/ttIFRhxyDPjBWSZ+EERJvJOE0m9HS+l6QghbGhYWWgNW93EZcJHj09WRNjAOiqVvu5UXVNWH01j6nUmmO4XIVXEkKTDBlht6eOWQcSicFS+qa3UvdpQ/RQ2LRfkpT1ugNzeZuJD+CxqqrYFHMnh4x2+xlnxydPVFBZ66oWYIkuleofjIDBBQ6yYahGQy+tbMGhp+fqBUubTndf4q3CJjHd2hS8ry7lrUf4Xh+IMSIEeFP4u7nvn0jqFgqiLgJM99155cW77p+87cQQLuJW0dXVvoel38gBEpVfU12jPqNwqLsa7AHteOoiSCBCu0JYACj5DhQmHrMt7zdnvXGSGLACVjUgscTlgEypq0hwvUs/QZ9Gp5osQ=",
 "e0c7088d381afbef": "8DT6nNv7gaKZUBPF2iItPB3Wmt5PUltWlctGaU4Itz/avRLcs21TTr9pTJ4buGpZT86rKcpmty00RGnqyGNd3mxUuXj2vjFUW9Y3kIcqNDPOSvxRPE8LgoY4brwlfV2FsA63D7sr7djHOj8r7uM8Qs+bqrNIiavSs5LfdOvX+cGIfH1SVL3h184fqFwYEsArkXKe5KwlTV9uD8nbMp88bCsAay12YgDpPPVyQ+jZzMno2bNEWGgMJHbaPPLwUjyG39lnPpJVgazYKK6YdPgnQJdNpexbYtZVvUjMGvIr3oc3UBO93TfO+WPUpMBaCp5NOPpJIi3Q1ujA1YxPgLHtwLE3sWlrUefHCXdnrIn56q+Zkt0Rsjo+ZOdJz3OL2CxHrvMYmoVHY/Mij78Y1ZKbbO32nyyWHQvGyODkhwS+ekQUUr4NAt4N7yJ/j9AkoF9TC5/D6dQnOq9WLPPQ1t0d+DSL3RJTf/yolBWKe+SEPn5i4EanwUqmstVoRYkqu9fN/x5OShJcPjDG+hec8Sq0Xo/mTp+/w2AmtwFd9Y8UZjTJgtA6nXjanJ3eatEJRZbupriaApb5RRyNEvRdjxgFs6mvPZ11Ds0=",
 "b9381688493301d7": "u7HKJEOt+KmsnKJkDYBb4oaRc8vJj1pztEaCaZJ7fhGWxVHfNmGw7UzP+8ofCaNZ9w7CX2ZVV3+jbOOifTwXj4j53T5JDSWMMXnEqx5wGJkm2laIFI5UOR+bd9fHGYIhk/1XEWTyB8SVDQQ5oDTuA+Vy6SvntHpLKRV2JbHgo/BYhlISWgjxBGs27xUb5SH4KOwEwFIgefV8e3fXqvWuaPn4K4bgrO/7Z3ta3TnYz6hgMc/yAI4YM2Sj8fVyGpQ7iCLI5o1hNWUDSgLsXy1zRktPfFKhxYW2JCzPHEgeOyJODPCthfkQAF2UD5zYeoTwWGfuHnQODjkDFoIn8/j9AAfaD64LHQ7OuwAglJcwigJhbWd8m9XTXHsZL7GMW9EKpLxnKpcPN28=",
 "1fdd01f46564642c": "XxMU37nFEjBLuRCPVL3Elxkh3GWM7rXcBIzMMLhZ6zj7t7PCjRAu1MUL1sKi7bZzxe6mAp7k2ur0Y6sFObpFmzKDckacgsUibClJ7Q6j+CU2ON9aL2nh3GEk66c5/naT3RQbMQcpnF5ndIQNM0p5A8bk/AAt7GlK7iO1NbwBpL9w0AoH9K5fNy1G2Q+bHXiaypEXye80WOosodLZ+zuKQvFjyFIOCZ0YlSY8sUUgy+91eLR+e025wwhSePjskWxUGq4ZtxTA1R7MgafUOYO6Wj43ck7XdFGbw+PysiZCc5qD4gHcmtUBihUEKfYo+3y7BNC/+RqT0x6TKw==",
 "a03ffc690b09019a": "zD5LK3njmU1qAK1Ohm0URtzeCZvBMtlIYb6eAunsKUWe4ttse7yp72mvMpxt29idxjVo5yO/NLfUG46hwilNBBWnH90kEbr3l647G69R8Ss0OqKOsN8Ky1fEwtaLtzwkFRl+sMDstBm+3xozKo7GflU0HV+Xfkbo0hNHAIaEGiGfDSK9qLhlBmRMGDshUD8JamCXwqLKDlJYfXBBpwHGEnbiAQNMdK/ZMvT/LP1KKM9VzxmuqYcHccr5JwyAY2raYfBL8mExdmc0lyUM5xyYGsx6VMsbcrIgmNETQQUADCDkubwm8L6/LQfMke+Ecyq160y+NZaoWAvnamY=",
 "f373f64f577f630e": "SXFoy+esGQOEO59ZFi0ixicIrXEXg+iUQL8OcZaMAz3gcgoaG4VXm8Bcx/+8ZgTuezEZU2pt7nYLJ16T5cVOeoBxf3IbtFelESC5UCuZ9IjsCSSDqZQNbZ2xs0YTNqbTKPq1qIjQL+LSAOBgoKzNWh+4JYfwDkBzii3BhjyU0EJ+ye+sKRyOYqp3zHt8z15352y8F2H7bwL9m4I+Lbsa8aAJZBFUoMMDZ0sgCcvPBZg7rKxyPJKNPQB5zQPZRztorEnQgN1YWdApWtdvZGesVs7IP+OGUmjQmqh1S1Gb50ra5kJNsZPHptMmptR1rU7f2i3IFY9Q9gyTwAiybmYkhy10FXervorrisowgRTyM8o=",
 "50d09c5370a0f50b": "Am2BV1GTp21s2s4U4S7QhX3XnqZzFNLLR2sUoWzsqD8="
};

const sha = async (txt) => new Uint8Array(await crypto.subtle.digest('SHA-256', typeof txt === 'string' ? new TextEncoder().encode(txt) : txt));
const hex = (b) => [...b].map((x) => x.toString(16).padStart(2, '0')).join('');

export async function findCompany(raw) {
  const k = String(raw || '').trim();
  if (!k) return null;
  const plain = { name: k.slice(0, 40) };
  if (!/^[a-z0-9]{6,16}$/.test(k) || !crypto?.subtle) return plain;
  try {
    const box = SEALED[hex(await sha('id:' + k)).slice(0, 16)];
    if (!box) return plain;
    const ct = Uint8Array.from(atob(box), (c) => c.charCodeAt(0));
    const key = await sha('key:' + k), pt = new Uint8Array(ct.length);
    for (let i = 0; i < ct.length; i += 32) {
      const n = new Uint8Array(36); n.set(key); new DataView(n.buffer).setUint32(32, i / 32);
      const ks = await sha(n);
      for (let j = 0; j < 32 && i + j < ct.length; j++) pt[i + j] = ct[i + j] ^ ks[j];
    }
    return JSON.parse(new TextDecoder().decode(pt));
  } catch { return plain; }
}
