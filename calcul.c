/* __wasm__ : ki ncompiliw lel web, ma nest7a9ouch printf w scanf */
#ifndef __wasm__
#include <stdio.h>

/* naffichi cadeau mta3 Santa w fih el resultat */
void cadeau(double resultat)
{
    printf("\n   *    .    *    .    *\n");
    printf(" Ho ho ho! Cadeau men Santa\n\n");
    printf("          _  _\n");
    printf("         (_\\/_)\n");
    printf("     ______/\\______\n");
    printf("    |______||______|\n");
    printf("     |     ||     |\n");
    printf("     |_____||_____|\n\n");
    printf("     Resultat = %.2f\n", resultat);
    printf("   .    *    .    *    .\n");
}
#endif

/* traja3 1 ken 9smou 3la 0 */
int erreur(char op, double b)
{
    if (op == '/' && b == 0)
        return 1;
    return 0;
}

double calcul(double a, char op, double b)
{
    double r = 0;

    switch (op)
    {
        case '+':
            r = a + b;
            break;
        case '-':
            r = a - b;
            break;
        case '*':
            r = a * b;
            break;
        case '/':
            r = a / b;
            break;
    }
    return r;
}

#ifndef __wasm__
int main()
{
    double a, b;
    char op, encore;

    printf("*** Calculatrice de Noel ***\n");

    do
    {
        printf("\nEkteb el operation (mathalan 5 + 3) : ");
        if (scanf("%lf %c %lf", &a, &op, &b) != 3)
        {
            printf("Ktiba ghalta!\n");
            return 1;
        }

        if (op != '+' && op != '-' && op != '*' && op != '/')
            printf("Operateur ghalet!\n");
        else if (erreur(op, b))
            printf("Ma najmouch na9smou 3la 0!\n");
        else
            cadeau(calcul(a, op, b));

        printf("\nT7eb tkammel? (o/n) : ");
        scanf(" %c", &encore);
    } while (encore == 'o' || encore == 'O');

    printf("\nJoyeux Noel!\n");
    return 0;
}
#endif
