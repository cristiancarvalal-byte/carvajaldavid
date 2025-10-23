import itertools
palos = ['Picas', 'Corazones', 'Tréboles', 'Diamantes']
numeros = ['A'] + list(range(2, 11)) + ['J', 'Q', 'K']
baraja = list(itertools.product(numeros, palos))
for carta in baraja:
    print(f"{carta[0]}")
# A de
# A de
# A de
# A de
# ...