import { motion } from 'motion/react';
import { ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext';

const categories = [
  {
    name: "Signature Celebration Cakes",
    description: "Handcrafted masterpieces for your unforgettable moments.",
    style: "bg-[#2B1E1A]",
    items: [
      { id: 'c1', title: "Truffle Dark Chocolate", description: "Rich, dense, and deeply aesthetic molten chocolate layers.", price: 850, image: "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wCEAAkGBxMTEhUTExMWFRUXFxcXGBgXGBgWFxcXFxcXGBcXFxgYHSggGBolGxUVITEhJSkrLi4uGB8zODMtNygtLisBCgoKDg0OGhAQGy0fICUtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0rLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLf/AABEIALYBFQMBIgACEQEDEQH/xAAcAAABBQEBAQAAAAAAAAAAAAAFAAIDBAYHAQj/xAA/EAABAwIEBAIJAwMDAQkAAAABAgMRACEEEjFBBQZRYSJxEzJSgZGhscHwB0LRI3LhFGKikhUkM0NTgsLS8f/EABkBAAMBAQEAAAAAAAAAAAAAAAECAwAEBf/EACMRAAICAgMAAgIDAAAAAAAAAAABAhEhMQMSQSJRcYETMmH/2gAMAwEAAhEDEQA/AOtMAESBrUiUVKlsCwpxFBKjFDEMyKAcYw5IA71q1JqjicLmUO1LNWgpgN4qSj3VGy8Q1RrieG8EUNx+GhqKnJU/0GzzgLpMk1pml2rM8HbhNH2jan4/6mZYUqmxeqql3r1h+RTikyqWao1uUwqrBPMQq4q4VQmgwe/qgURectSJ7YB7SvCTQoMZlzRF4QiqeD3pXtIJZbbg1dReh634NXMK7M1RGZ6LTXra68VpVYrisYdiUXmiGHTCaHBWYiiM7VkZlTEmq6atY1EXqhMVKey0NE611CtVOz0zWkbKJHqdKabampEm1QvNBQvWMSNqp6zVNpRBgaVdCetFAaHJVUmaoppq1U6FaJCqmBVQenrxCzNawUWCqlXsUqIAjSpV4TVSJ4umsJ3qLEK2qdBgUPTEWJbzGKH8QYm1Fkjeq6UyqkkrMDMKxAg1dCDV4sg14tmnSoNgzrTMkAUQUxavVMUKMDs3WmOmL1eVh6rPMwDWZgThXpcV2q4/iIUkUNwiSFKJFppKStTwygkDpUb+IQ5isULCvGIi29Z/j5cRCihYTIEhJIE9Y0ongnDlFOr7WAlxaDNWeGL8JmqePeMVU4TjrQTvvRumE0oFqgdbqROIFeqWDTgK2HVBmiOGM3oRjVwkmrXCsR/TBJpLzRmX1pzGKE4hspWQaNNGocdhs4kaitKNoaEqYKBGlOJr1KI86jcMaVDR0jxTFd68bcFeqTJvWMRze1W2tL1GkVKmmQrHVC6acq1RRe9NYKIIE0lTNWAgbVGsUDD0edKomyYpUbBQcNI0iKhxDkCrN0c54lEmaTuoAqVswKayJM0P8MevqgRTGEb0nLmrKEwIoLLMMBr0qr1SajnU05h41r00xBr3NWMekVXxSBBqeaAc18yMYNGZ1Vz6qBdSvIfeg9GJV4dKUFSiEgXJNgB3NXOD8QZdQlTJSUkWKbg+Rr565v53xGOVkulqfC2nfpm9o/Kt5+mQLGGTmWQVEmCbJPQCglQyTZ1Jx6JBrnHNnEncFiQ+PGy4QHE9DoFJO2lbdnGtuiF6+0NaFc08tKxDCkIIcBBjZVPsWqIsHxJrENekaOYbjcHoRQtKYiZ9auatYjFcNehUpPecqh3FdL4BxtnFoSU+FY9ZO4PUdRU5RCmHWnoSDNQPcVy71VxjnxqJnAlfjUdKAyLnEMRmYKp1FUMPxVTbIOwItVzGpHoD9KDYxn/uxP5rUp3f6HjRuuCY8OJzDT8tRXPXNOTeK5VKTNrSK37L+ZM1TjlcSco0SYzD5hmGv1oaaI4d/WagxWFhU7GhOPqKccvGVG0CamcSKckUnCIpEqKN2R6Ck2uTUAbIBkzT2k3oWGiZaaaW+tTERUbhphSEoivFkU55UVGsTFYI1E17UzYgUqwAsarxmV2FSYhUCvGEwKs8ujmG4g7da9UcqYpoEqnpTHl3oN+mJMNerQNRNiBTs1NFUjDlGmKTaK8Uu9eIXvWMOrxSgNaocc44xhWy4+sJGw/co9EjU1xjm/n5/Fy23LTPsg+Jf9xH0omNlzl+pSGczWFhxzQr1Qny9o/KuTKaxWPdKpU4o+stWg9+w7VouWuSHH4W9Lbew/cryGwroKuFN4dgwEstJEkn6ncmsMkjn2A5fbwwk+Je6jt/aNqttvFBy+8e+jpRh3ElbbnpBMRlIIIMaGhSuFlwkhaUACZWY06Aa+VI2kWSfiPWeJuIMgkVo+D855TC/D9KzWH4QpxBKXCojSEEBRHQqiZ2ofxPBvMjM4iUe0Nv7htWUkFxfp1rFt4THt5XkJcSd9x5EXBrmXMfIeIwKw/gVqdanT/zEduih+XqrwTja2lS2q3Q6V0LgPNRcIStvX3imslKHqM/ynzO3iVBt8+jeFilVsxHSdD2rU8QxKUphNAv1C5NTiFemYht8AFJFguLgKjfodqyHBea1hf+mxoLbifDmVa+wX9laGg0KdEWuWCZg9aqqZDmGPUA29+tJtwKZWnoLVS4Y8FMrEkETpqKjJZ/QyYI4aFIdjsa3/BMSSiKyzLOfKoe89aucK4r6NZQTYbUkHQ+0ag4vIRI1IouFpWI7VksfjhllNhKT8xRXhmLGaAdvvVlLNCOPpZfkSKYk2vV/FsZ0yNR86oxaKSUaZWMrR7lgU1lBi9TA6VGtcVjD11GK9cuKizyLULCkerIpoRvSS3vQfmDiISn0aCS4dI2raClZef4khswpQmlWewfBioS8cyj12pUvZjdEbhTmZUdKkedgV5h29+tMdEqiujw4h6VQmarsXV86kxekCvMK3AJND2jFvNTVVErEJixqPEYoJaWsz4ElRgSYSJMDcwKoYckwCaxHN36htYUFtgh17eD4EnuRqe1Y3nH9QnsRLTMtM6T+9Y7nYdqpcq8jvYqHHJaZ9o+sv8AtB+prJGSBZcxXEH75nXD8Ej6JTXS+V+Q2sMA7iClTlrqshJOgTOpmrGLeY4cyG8MhJXImd+qlq1J7VUxXE8TjWkpQppPiSokg+LIoKAR7KhG8XSY2JDkkUjBvPhsXX0N6Ce9Yr9ReNlWFUjQKUjz8Kgqf+NH32XCFpQoyk3zJImQD4VaFN/deuW8+YlSR6NaSCTae15Fa00HpTLyeJulhpbZQAVKKlKBKydimIvN5mq7PMIyiwU4jwyUAApkkEnQqvEgaAVh2eKOJhJWogWAJJAHYHTSjHDOJtwsuIzKASUjNlCjnTmBsZ8M2tUaOjsa/BcxOrUEi5JgAC5OwAG9G38eooWhbcK0KXAQJ3SdxauaMcRT6SVAhJKj/TOUpMEpynaFR7qLYHi7pzf1XFTcoUolKlAQCZ0NgJoDWRv4YsvFI9UmU+Vre6a2vAcUkR7qx/H1ArQsCDpEzbpNFOEPgAVVO0RkqdHVRK2tc0aEdO/Ssnzlys3jG0lUIdEhLoFwfZX1SflU3DeKlEEGi44k2+hSRZWsbTvFGyfU5RwjmF/h7hwmMSSkWB1KRsUn9yO2o+VaDCvRmKSClQzJIMgg7g7ijXMPB2Mcz6N3wuoHgXuD57iuW4fHYjhzxYeTmRJOXYg/vaJ0PbTr1oON5BVHS+WcUVKAnfTr5VLxbCZV5haaB8sY9KnEqQc6CrwqFiDuFDUK7VuuIsBaO9SUcUGLoz4fKkFJ6GDRLCPw4gg+sj6QfvQgJykg72rzD4jwtnocp+Y/ilaors6LgMb1q081uNDWW4ZiT51pMI+RrpVl8kSa6vBGioF+selEH2pEoj86VTWiDU5Kh4yTEBaoiipxYVneOcZhXomfEs2J2HnSukOrY/jPGPR/02/Es/LuaqYFgI8azKzck07A8PCBKvEs3JNW1J6ikspSRXVjJ0pUlsCaVANmvKoFMwpmSarYrEiAOtOW6Eorrbz+DgHLuTFOxCTASPPz/kVDg3JPlQHn3jLuGS04hsLQSpK7kKEgEFPXRVqEPsAcacSNvpFPYuexBEe41nuCcXbxCQttVjtuO/2PQ0fw9r04zRlcFyLgku50oJKTZK1FSJG8HfzmmczcxFlJSlMLukDpFifIVoOIEtX/AGm6T8yD3Fcp5t4hndUZmTCdh1k9bn5UZOkNxxtg5nGKU5mdVIVYkjNEm+XorvBo03zbhEKFsQtYBSopCbFJyglIN5EGQaBoLamSsrhxBTl6km+dIkAlOUWNoUelaHhnFkSyVqaUpaQtRQE5gTYpdsPGIv7q56Or8BXl3mLDO5wnEKWpSiQ0qykmBYCAY+N5vTuacIHcOtJTmlOpGh9rzoJzRwPDhQcCSnMZStuxSesjv160Q/7ZdQz6PEfuEIdjL6QHZQ/av5HztRbCkcUWYPcWPmKsMuijnGeW1El5m4UpRKehnUUBLUeFYLatiRb30+1ZG6dBE4pr0aYSQ4FKzE+qU2yx0OtNZx8HWPt8KHONlOpSe4INWsBwxxfjCFFI3yz/ANIPrK6Det1D3NVhWJeQl5xCEqTKFXUlcplJECQD1IEb1o+F8I9IlKmlZ0kHMoZShKkmMuZKpM6+qIuDQLhzpQG3XEJdSz4Uh0QCiIynKCTqTF9Kt4vHIYcQhDr7boQi7IQtp1SrguBRUEk6GDA6Uik/BnFN5NG7wjEJBKQkgdFCfgaHoxykKvKVD3VoeB8aacVldLaXgDlymTltKpUAUokHc7b2HnNGBac8OdKXYzASM0X8QGpEi9NYOq8KKOIzCxqNe4qLj3D2cYxkWPELtrEZknzrPNqWhRSqxFjRLhmIUpaUATKgPiaYDp7OfYXEP4HEEaLSRIPquJ2MdOh1Fdh5S5paxSPD4Vj1myfEO49pPehH6gcvoWuSg5AACsatk2SfKx7VzfEYV7COJMkbocTYHyOx6g01WQZ2ribImReaFNgQR0WPmQfvVHlfmxGJSGnrOx7lxuOh7fgJ4fD/ANRe4zI38qlJDpmpwDASM2/SimGdB3JFUGWCpII/O1T4ZtQVpRQGWn8SUoO3T41aY/qIB3/LGmutSmYnqKsYQjLYUa+WRL+jK8a4gvP/AKdsEL/ceg61Hg+HpbGkqOqjrWk4jgguVADOBY7x0oQBeDqOtRlGmdMJ2hiUXFJxE17EGvSYpRyqvD96VWFLA2mlQpGyGDgm1q00qrxLAKJGVXxq9hxCZqmpZKtdavLX5OIiweGdQCTee9YH9UebfRZMOWyfEFLWT6pynLA3BzG/Y11CYFc3/VXhSHigrEZklObopJkT5hR+FUSSVGMZgcUppXpWSYN1JHX2k9+o3FdW5U48nENgyJ0MbxXz9hcS5hHPRueofVVt8a1vCeKqZWHW7pProH7v9yeih862hjuj+HS42ULEpNv8g7HvXHub+Eu4R8xcOIWELIkKBgGPZUAY/wAGun8u8ZQ+0laVSCNfrPQjpTuP8ITimFsqICvWbV7KxofsexNFq0GEurOGNM+EIjXKQdeoSLe+1QFaUqCggeqRZSrqIsoyTB7CBV5xCkuKCgUrClZx/vm+m4IOnWosW0kj7fx0qLOpB/gPNqW2yHE54EBMxIOt6ZxDjjGJBQpBzQCklUIibpEGc4sdCNdIrEPlQkCAOpp3C8KpxRAVtBVsBaQjqqDNanQXJXg6tytwbO0FKskib9PP71IOWsLiSQ0sKImSBKDBAICtCQSNKG8NeLjaMPnVkTkSEHwjpdWhEn6TWj4dwsYdxS05kOuK8ShdJJ3IMjxeG+8JvNMuTxE5cW22C2eRG0KkpEeVZ/8AUxaWEstN5kC61BJKQTMIuNDGfv8AC3Q0caUF+jeABPqrAIST0IJsflXL/wBXyr0zRk5VINrxmSowY8lm/fvTtprBJJqWQKMW+poLIlkr9GFhKYSrLmIFpnKZq3w1KENFC3UhIUFoTlzOlcEDxa5IOkxagGCxqw2UIzqA8RFyhNoKyBYWtPapeF5s4KZUsmAACVHsmKjR0JmqVikvoTdxtaQFT6ADxI8SDmMgixIUehtWm4TzCp3OgtpcKQPW8GZCgJyrk+MEEzAEHfbCYLiDYcbPpHDEIUFA2BJMZcxzoSQLGNorQ4biWVslCQVAGEyBOnhBi2lE1WTcZWlCwSYBISD3JtNFuSmEKxBJiU3EkD33rJcx4w5M4IhMKjUgpUlWvSJHwowy4pDiHU6KA+dPx6J8qydWaaSDmF81lbz09380K47ydgnW1ekBQFa5SAJ2ISRAPcQabwbF5kFcaaeetY3m3ndQKm2SFL0KzBCOyR7VVOasmG4xy+nB4hSVO+kCLoSDClGTlK8p8CYg6ztaDW74U8oNoUu6ilsq/uI/zXM8W9Ji6lqO5kk9STt3rV8q4lSm1oKy56MI8RtJzFRA3yiwE/4qc9WPHZ0zgfEwmypvWmaxjZ0Irn6DFWGHlDQ1NTaKy408m+W8MpPzrzDuAiaC4Bw+j0P094ojhEwnXenTuRBqi7mGaahxmDQrWx6ihXEuKBCwCYgSdNBue1Z93m1brmVkWGp2jeklOKtMeEJPKDmJaU2YULbEaGq7qp0NGOH4kOthK4Nvw0O4lw0o002NJOGLWi0J5p7IECvKjaSqLXpVMoaHELgACocMkEzpFV8W94vlNWWbJ8710rMjhHuKjSsbzy2HUBCjABkRsetap9ysfzMqbbqMe7f5U0mNE5TxJgwW3kylXqq69x0NCcJilYdYbWZQfUV9jXSOMcPS5DZFtbaiLCO9YfifDspLTl0n1Vde46HtQTC0aTlvj6sM5nTJbUfGgb/7k/7vr8K7Hw3FodbQ60rOkgEHf8mvmfB4hTCw24ZSfVVt5VveUOZ1YVepLSvWA1SfaT9xv56usA2bPnXkk4hS8Th1Q4UgqaI9dSbEpUDZWUC0XjvXK8ZhH5ICDY9r+8nSvoLh+OS4kKQoFKgFJI0O4g1X4twBpw+mSgFf7h7XePa+tHqmFcjWDhfCuUMViFWSED2lGw9w1qVhCWmwE5lKBUSVGErBjKeqd57RGldbxRysuxb+muP+kxXJ+IkISDBM+EREDuT5UnIivFK7E08tXhF+oHzHyorg+KYkKCGpUBohUqhQPhJPrRnUm1ZtjiBbhQFzf5/4qy7xVK87hK0LGUIAuDuVLVbSBAg/eopF2zpDOMOKQfCifGlTSlgK8JT40LANgFixF5GlYTmtBdaKW1qV6IqLZIIOZByqbE9p7eEVd4LjEhwlxba1RAU3ORIVGZKZiJIvFpq/zHmDf/gwklKhIyr6Eze0EeGNqa8i9bicmweKIN82VXrpSooCxOhjairOKN1IQEEpA8JIiBBKY0J3p/G+CrQsrSkkHUDXzFQ4RaY1g9DY07RKMiOSL1abdUYhR27fC9IhOxHxqzwvCqdeQy1BWswN46qMbASfdQofsO4qpZaKjJCjlm8FRuRPW+lbLl8uKYPp2vQhsAeI6wLk1sXcRh+G4ZCVHwBJEWKnFTJlO5JNcu5p5kViVEkBprZtOnmrqflTpdSLn2L/ABrmxRbDDBKW7lS91k+z0SBasY7iypWRsSrcnRI6qNQekW+cqPCgar+yepojh8JlAQ2kkk6C6lHqTufpWEIAAgG8k+so6q7Rsnt8a23IXDlKZeJBSTcTrEWqTl7k+IcfurUJ2T59TW64Bw8pA8NlmT2Tt9vjSPOBtEOE4auBm6CjWD4MBCjai6GQNBTXcRAkH3UyikBybK+MOVB2Ea1QZ4gA2oqMRJnSwqvxrFktkJEFRiJ+nyrLc08TKEt4YEZlCVx01i3U3qMpU7KRh9g/inEl4lzKmYJt+dKLYHDpbSAPeepoZgWyB4RHfeiTGCUrUmoZZ0qkFsFxlLIJJsBtejjfFVOtyQAk6Dc0AwfDRqfnvRkJFrD3VRSklQsoxbscYpUixN6VAwmvEoDvRBXvqDCNzJ6WqZaOtdHGqRxFZ01nMYjO4o7IEDzNz8orQ4iwJ2igWJTlat6yr/8AuUf80JDID4fD5sy9Co28hb+ao8W4OlxJSR8NjsRWgbbypCY0FMcRQRQ5NxfhhQS06JB9VXXuOh7UKwmIUwoNuGUn1VdexrrHFuHodSUL067g7EGud8Z4WWyWnRKT6quv8HtVExJR9NTylzSrDHKolTKjcalJ9pP3H4evcH4ilYCgQUrAuDI7GvmTCYpTKg2syk+qrr2PetxylzQrDKyq8TKjceyfaT9xTJ0Js6dzM1lK0i2f+L1yN8pXmQk5haCRBzZRNtoVmHleuw40f6lpK2iFqEEXHiHY6TeueczcBdS56bIpH/qZhlED9wJsTGt9hWmrQ/E6dGPxuDKQCASBr77/AHqFL4SUZUglMSDcKIm6gfy1F2XFAaTJ9XtsZ+1GuD8BdfzKZaCiLKWqMg6JE69dD9KijplWzLYFSmykpmU7jURqQdj32oqzhFvStoLUpIKlKJKlEJEqJJ1tW54Z+nxzBx3EBKxcBpIt7yI/40Xb5RbaWXGHHMxnMlUQrNdUZQNaboxHyoy6cMpSEyiFFIm28Xoa/wAnpdVmUmD1Fj8RXQsNgOo/mrH+lSKtRz9jlqv08b6q+Jq7hF4ThWZSEZ8SUkJEk5ZiSon1RbQVZ5r5wSklrDQVCynP2jsnqe9cw4lxLLJJKlG5m5JO5pfwG/sJcb44txRdeWVKPwHZI2FB8Ph14g5lylvYaFX8Dv8ADssFw8qPpHvMIOg/uH/x+PStDw3hzr5hsQkess6Dt3PalbSBsbgsMVLSy0kFRsALAfwPy9dW5a5Sbw6ZWApwi6jt2T0Fecq8GbQhtIQJEKKouonqd61eMTEVv9MBnML4ssWUY8rXPwFEsA1/UVGiQEx03P2pOoBMnYR7zv8ACpMCqBf1vnQWzbLildaoYp9KASSAN5+tV+OcWQ0nMtWUd9Z+9ZL/AFC8cDqlu47q7qj3WpZT8RSMPWXDxMYhw+hulNs37ZtMdaFYrl6MQHFEkqIMmtHyzgktpKYjQ1Nx19KMpkeZ013qTVx7DdvEPa4WhAmKiedEwn5a0B4hzR6U5GT4dCrr2FPwToEFU2/LUZSXhWEX6aDPtpa87ef8Vbaknt9aG4eCJ6m/+asrGXQ1MctrcpUKU6onQmlWsFGtS1AioVpq2pNRqTXbRwAnGomE9T5W1ND8Y3mWBskZj56D70ZKJJVsLD71SSxMq9o/IWFTasZMFPIqutu1E3mDVR1NCh0wY+z/AI71mePYYOq9GRaw95O3etXi1ZQZ0Ams/wAObzLUsiYuffp96V/QbMFxrhBaJbc8SD6quo+yu1DMNiFNKCFmR+1XXse9dO5kwyVNkG6VdvVI38659xDhy2/C6JSq6T1H2NUUvBXE1nKHNa8MoJUSWibjdPcduorr2C4yhSASQptSZ6iK+Z2HlNEJWZSfVV9j3racrczKw/gXKmVajdM/uT/FOmLR03iXJ+DfKlpKmlK9mPRgxBhGgneOpoty1w9GFZDCDmiSVG2Yk3MbeVU+HYxCkBSSCCAQRobRVprFAmQaOg23gILbvTwYqNL061R4/wARRhmVPLNkxYbkmAB7zWFLONyNILi1pSkSSSYFcl5w51U/LTJKGdCrRTn8JoXzVzU5ijKjlbGiBp5nqaxbuIW8oobsN1bD86b0G7ClRJjeIEn0bQlRsIq3wzhIR43DK/kny79/h1qbh+BS0ISCpZtMeJR2sO+gHzrbcF5SPhXiPWJlLcSABeV9TcW/ArdIxDytykcV43JQyPcV+XRPetojBhtPowgJAICQm1uvnR/DYfI1EbR8arBqSAbxoewv/FSnmkay3wZEqVI0MCr+PR9K9wLWUd6mxiLe41bwHpn3sSfQFUghU301MCfjUmIf01Choeo6GmYlvI0EiL5Re+4J01qRWFK9dKlkqqWTKcx4JeIUhV8gJA98XPwo9y3gUtpUnpFXOKIShANoBv8ACsVxLm5V0YXxKPhKv2pHUdTSP4zyFJy0HOI8wNYbOVElX7Uj1jc2A+9Y/GYh/GHM5KET4UDbzO5r3CcNJOdxWdatSoadh/FEm1RtFh5Cpufh0R40iHC4AJGgjt9KJteFJOh00+lQsz5ibRVpbnWU6dYIHfagUJ8IogE7n4irKsSUjqdhuapKUkwdD9BUrTp1uegG571gUXRicoExO/TyFKqhw4J8Uk7xoO1KiLaN+aie076Cp4qICTPTSu1nnFR5qwSN7e7evFIqylMkn3CmrRQSCDnmxVF5kdKMOIqq63QaCmZTmDwt5faMR23qlw3CFCJ9q/u6fCiHGmszoSOw+P58qtvNhKewHyA/xUlmTKIyXFDmdCB5W6nX7VDzFhElsNKFjod0xYQffV7AtqU6VRPXtM/GqfGFy5l6W8t9ffS3ixjnXEMGUEtuCUnQ9f4PaqrLxaISsyk+qr7GumI4ShxkpcTIJMdRt4el5rD8Y4WWlFtzxJPqq2I+xFWi7WRHEM8u8xrw/hPiaVqN0n2k/wAVv+HcSsFJOZJuCOlcSZcUyrKq6D6qvsa0GC4q42gtoPgWRInQTcp6U6f2BHSuJ/qEwyQgIU6vokgAeZNYrmznh3EN5FhCG5CsouZGkqNZrFvpblRJJJtOp6CquHwCnVZ3bDZP/wBv4oBsgQheIPst/M+X86fSjWDwtw0yiVHQD5kn6k0S4NwleIX6NodMyv2pHf7AV0XC8ut4dAaa9dQGZf7ydB5C5sNKEnSFBvKnLyWCFqhbx3/agf7e+on6VrcOznciAcpj7/OruBwQbQNoHnMDWn8JYIJJP5+CkaeEayw9sD+fl6bhsOLk/nX7VDisSMxJNtPhXjnFENtyVDSdvdNBNdrYVFvQVTao8fiUhskna3nWUVzA64crSJPUgxH1NTIxKWgt7EOXT1IhMC+UbST5038iY/8AFWwi2j0pzKGVKTYHUkDXyqDjHHWcOiVqA6Dc9gNzWNx3OTzvgwqIkz6RQgCfZG/vqhh+EEnO8srWd1bdYG1TfIlorHivY/G8Tf4grKZbZ2TPiV/d/FWW+HobgJi2pFTM4aNB5eXWrJw1xOvy8zUZSsvGKRXkBM/h/mpcO2T4r20G3meprxLIza2ExO3eNzT3HCBAF9v5NKMemJCSBO5FoFOK0gQDM9bE9/KqLQk3kg9etXc4Ig+8/YGiA8aaUuYtt/ietX2UhAiffMz2pYBgBPSTaN/5/wAUsQev/HX870RWPD//AOC0fGvarMpAAIAlVzmJM+UbUqaxaOhOL/ikuwA62pUq62eeOy00ilSpjEam6rut0qVBmAGHw2Z0qN4k/H7VDx0ZW1d7e7eKVKudf0HTB3CmIaKtySfh+Gs1ikSqesn6kj4g/GvKVJLSKGkGHCUgbARQTivDUOpUhfu7HYjoa8pVUKOecRwWRamVQqND2Onvqg0hxsEJIIzJSJkRnmNtPDSpVRE2WsNg5JWs5lA/DskbeetHeAcJOJcKAoIQkSrrHRO017SomOs8rcGbZbIQAB0+5O5PWpMDh875Uf2yR9PvSpUktoUKumEK6VVbx2Rla40BMdwKVKlk/l+h4qzIOY9bigBa5nYm9pIojhuHpJzOEr7be6lSqUEdTxhA/mDm0YWENtyszlJgJGxmLms+1h3cUtK8Q5nGoRcIF723NzXlKllJjKKRp8FhEITptPTt7tKsHDhck6DbYkX+HalSqY4lDJPUxrfXSnO6hMCbSfIbRoL0qVazFRTNyQbDapMPgySJOuvxsKVKijMcGQEmQLn8tUTLKZvJ0tNpVMe616VKmWxXot4hzJKzeBtb5VXwv9VV9N/rHypUqxvCyHUkkmY0AsYAtSpUqxqP/9k=", badge: "Best Seller" },
      { id: 'c2', title: "Hazelnut Praline Gâteau", description: "Crushed European hazelnuts paired with velvety chocolate mousse.", price: 950, image: "https://media.istockphoto.com/id/947714388/photo/chocolate-cake-a-beautifully-decorated-cake-a-piece-of-cake.jpg?s=612x612&w=0&k=20&c=StfLuDfV1ON4QV7C3zxhnRQv0AeS8DDM7YJ_PuoAAZI=" },
      { id: 'c3', title: "Wild Blueberry Cheesecake", description: "Creamy vanilla bean cheesecake topped with wild blueberry preserves.", price: 1100, image: "https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&q=80&w=1500" },
    ]
  },
  {
    name: "Luxury Indian Sweets",
    description: "Royal textures, saffron notes, and traditional elegance.",
    style: "bg-gradient-to-r from-[#3B2A26] to-[#2B1E1A] border-t border-[#C89B6D]/20",
    items: [
      { id: 'i1', title: "Rabri Ghewar", description: "Crispy Rajasthani honeycomb topped with rich, saffron-infused milk cream.", price: 350, image: "https://media.istockphoto.com/id/1412258235/photo/ghevar-sweet.jpg?s=612x612&w=0&k=20&c=2Q6g6kQeQlieq0WWzW-Kwlo17BWzorszIvP7GXQq-Wk=", badge: "Signature" },
      { id: 'i2', title: "Kesar Pista Milk Cake", description: "Melt-in-your mouth textures layered with premium pistachios and pure saffron.", price: 280, image: "https://media.istockphoto.com/id/2240487558/photo/assorted-dessert-sweets-and-cakes-close-up.jpg?s=612x612&w=0&k=20&c=1TeuwjMSLitdliekHklK5qfxrxkE3ZYTbrCPW9i-ZZU=" },
      { id: 'i3', title: "Dry Fruit Ghewar", description: "A royal celebration topped with premium almonds, cashews, and silver leaf.", price: 420, image: "https://media.istockphoto.com/id/1332880360/photo/ghewar.jpg?s=612x612&w=0&k=20&c=hYTNVEwXYQwJQVWjShMiWUQUtjTgW08PcKqBo57_ur0=" },
    ]
  },
  {
    name: "Eggless Premium Cakes",
    description: "100% Eggless, 100% Indulgence. Exceptionally soft textures.",
    style: "bg-[#2B1E1A]",
    items: [
      { id: 'ec1', title: "Fresh Fruit Vanilla Cake", description: "Aesthetic layers of soft vanilla and premium seasonal fruits.", price: 750, image: "https://images.unsplash.com/photo-1608830597604-619220679440?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8RnJlc2glMjBGcnVpdCUyMFZhbmlsbGElMjBDYWtlfGVufDB8fDB8fHww" },
      { id: 'ec2', title: "Celebrities Cakes", description: "Creamy Biscoff frosting on a soft, caramelized biscuit sponge.", price: 890, image: "data:image/jpeg;base64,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", badge: "Must Try" },
      { id: 'ec3', title: "Red Velvet Cream Cheese", description: "Vibrant and aesthetic layers of velvet cake with rich cream cheese.", price: 850, image: "https://images.unsplash.com/photo-1579306194872-64d3b7bac4c2?auto=format&fit=crop&q=80&w=1500" },
    ]
  },
  {
    name: "Brownies & Dessert Bars",
    description: "Warm, gooey, and cinematically rich.",
    style: "bg-[#2e201c]",
    items: [
      { id: 'b1', title: "Molten Lava Walnut Brownie", description: "Oozing caramel and dark chocolate fudge inside a dense walnut body.", price: 180, image: "https://media.istockphoto.com/id/1226434951/photo/a-chocolate-walnut-muffin-on-a-steel-plate-against-a-reflective-surface.jpg?s=612x612&w=0&k=20&c=YlP2RrDjIOhPnTFT9HKMn9WyU1Xt1AuXkW8uxsaRpIM=", badge: "Best Seller" },
      { id: 'b2', title: "Triple Chocolate Fudge", description: "For the absolute chocolate purists. Glossy, dark, and intense.", price: 150, image: "https://images.unsplash.com/photo-1601576148304-bd2b2c0085ff?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8VHJpcGxlJTIwQ2hvY29sYXRlJTIwRnVkZ2V8ZW58MHx8MHx8fDA%3D" },
      { id: 'b3', title: "Cookie Dough Bar", description: "Layered luxury. Baked cookie dough on a soft brownie base.", price: 210, image: "https://images.unsplash.com/photo-1622485832460-7e78062fcb10?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTV8fENvb2tpZSUyMERvdWdoJTIwQmFyfGVufDB8fDB8fHww" },
    ]
  },
  {
    name: "Muffins & Bakery Bites",
    description: "Aesthetic cafe companion pieces.",
    style: "bg-[#2B1E1A]",
    items: [
      { id: 'm1', title: "Double Choc-Chip Muffin", description: "Giant, aesthetic peak filled with molten chips.", price: 120, image: "https://media.istockphoto.com/id/967700538/photo/dellicious-homemade-chocolate-muffin-on-table-ready-to-eat.jpg?s=612x612&w=0&k=20&c=U6dORIX9vaX8R8WWhQM9fOYcPXN6fw-QsZ3e--NF2XI=" },
      { id: 'm2', title: "Blueberry Crumb Muffin", description: "Buttery streusel topping over a soft, berry-filled center.", price: 140, image: "https://images.unsplash.com/photo-1607958996333-41aef7caefaa?auto=format&fit=crop&q=80&w=1500" },
    ]
  },
];

export default function Menu() {
  const { addToCart, setIsCartOpen } = useCart();

  return (
    <section id="menu" className="py-24 md:py-32 bg-[#2e201c] bg-grain relative overflow-hidden">
      {/* Decorative Warm Lighting */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-[#C89B6D]/5 rounded-full blur-[150px] pointer-events-none mix-blend-screen"></div>
      <div className="absolute bottom-0 left-0 w-[800px] h-[800px] bg-[#3B2A26]/80 rounded-full blur-[150px] pointer-events-none mix-blend-multiply"></div>

      <div className="relative z-10 w-full mb-24">
        {/* Section Header */}
        <div className="text-center px-6 mb-16">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="text-[#C89B6D] text-xs tracking-[0.4em] uppercase font-light mb-6 block">The Collection</span>
            <h2 className="font-serif text-5xl md:text-7xl text-[#FFF8F1] mb-6 tracking-tight">
              A Cinematic <br className="hidden md:block"/>
              <span className="italic text-[#C89B6D] font-light">Dessert Experience</span>
            </h2>
            <p className="text-[#F5E6D3]/60 max-w-2xl mx-auto font-light leading-relaxed md:text-lg">
              Explore our premium handcrafted creations, designed not just to be tasted, but to be felt.
            </p>
          </motion.div>
        </div>

        {/* Categories Loop */}
        <div className="flex flex-col gap-24">
          {categories.map((category, index) => (
            <div key={category.name} className={`w-full py-16 ${category.style}`}>
              <div className="max-w-[1400px] mx-auto px-6">
                
                <motion.div 
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                  className="mb-12"
                >
                  <h3 className="font-serif text-4xl md:text-5xl text-[#FFF8F1] mb-3">{category.name}</h3>
                  <p className="text-[#F5E6D3]/60 text-base md:text-lg font-light">{category.description}</p>
                </motion.div>

                {/* Horizontal Scrolling Wrapper */}
                <div className="w-full overflow-x-auto pb-8 hide-scrollbar cursor-grab active:cursor-grabbing snap-x snap-mandatory">
                  <div className="flex gap-6 md:gap-10 w-max pl-2 pr-10">
                    {category.items.map((item, i) => (
                      <motion.div 
                        key={item.id}
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true, margin: "-50px" }}
                        transition={{ duration: 0.8, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
                        className="group relative w-[320px] md:w-[450px] snap-center rounded-[2rem] overflow-hidden flex-shrink-0"
                      >
                        <div className="aspect-[4/5] md:aspect-[3/4] w-full relative">
                          {/* Image */}
                          <img 
                            src={item.image} 
                            alt={item.title} 
                            className="w-full h-full object-cover transition-transform duration-[3s] group-hover:scale-105 sepia-[0.1] contrast-[1.05]"
                            referrerPolicy="no-referrer"
                          />
                          
                          {/* Dynamic Overlays */}
                          <div className="absolute inset-0 bg-gradient-to-t from-[#2B1E1A]/90 via-[#2B1E1A]/20 to-transparent mix-blend-multiply transition-opacity duration-1000 opacity-80 group-hover:opacity-100"></div>
                          <div className="absolute inset-0 border border-[#C89B6D]/0 group-hover:border-[#C89B6D]/20 rounded-[2rem] transition-colors duration-1000"></div>
                          
                          {/* Badge */}
                          {item.badge && (
                            <div className="absolute top-6 right-6">
                              <span className="backdrop-blur-md bg-[#2B1E1A]/60 text-[#C89B6D] border border-[#C89B6D]/30 px-4 py-1.5 rounded-full text-[10px] uppercase tracking-widest font-medium shadow-[0_0_20px_rgba(200,155,109,0.15)] glow-effect">
                                {item.badge}
                              </span>
                            </div>
                          )}

                          {/* Info Block */}
                          <div className="absolute bottom-0 left-0 w-full p-8 translate-y-4 group-hover:translate-y-0 transition-transform duration-700 ease-[0.16,1,0.3,1]">
                            <div className="flex justify-between items-end gap-4 mb-4">
                              <h4 className="font-serif text-2xl md:text-3xl text-[#FFF8F1] leading-tight group-hover:text-[#C89B6D] transition-colors duration-500">{item.title}</h4>
                            </div>
                            <p className="text-[#F5E6D3]/70 font-light text-sm md:text-base leading-relaxed line-clamp-2 mb-6 opacity-0 group-hover:opacity-100 transition-opacity duration-700 delay-100">
                              {item.description}
                            </p>
                            
                            <div className="flex items-center justify-between opacity-0 group-hover:opacity-100 transition-opacity duration-700 delay-150">
                              <span className="font-serif text-2xl text-[#C89B6D]">₹{item.price}</span>
                              <button 
                                onClick={(e) => {
                                  e.stopPropagation();
                                  addToCart({
                                    id: item.id,
                                    title: item.title,
                                    price: item.price,
                                    image: item.image
                                  });
                                }}
                                className="w-12 h-12 rounded-full border border-[#C89B6D]/30 flex items-center justify-center text-[#C89B6D] hover:bg-[#C89B6D] hover:text-[#2B1E1A] transition-all duration-300"
                                aria-label="Add to cart"
                              >
                                <ShoppingBag className="w-5 h-5" />
                              </button>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-20 relative z-10">
          <button 
            onClick={() => setIsCartOpen(true)}
            className="inline-flex items-center gap-3 text-[#2B1E1A] bg-[#C89B6D] hover:bg-[#FFF8F1] px-10 py-5 rounded-full transition-all duration-500 uppercase tracking-[0.15em] text-xs font-semibold shadow-[0_0_30px_rgba(200,155,109,0.15)] hover:shadow-[0_0_40px_rgba(200,155,109,0.3)]"
          >
            <ShoppingBag className="w-5 h-5" />
            Review Selection
          </button>
        </div>

      </div>
    </section>
  );
}

