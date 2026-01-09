#include<iostream>
using namespace std;

int main(){
    int n;
    cout<<"enter n value : ";
    cin>>n;
    
    int a;
    a=n%10;
    
    a>0 && cout<<((n/10)+1)*10<<endl || cout<<"enter last digit above 0"<<endl;

    a>0 && cout<<(n/10)*10<<endl || cout<<"enter last digit above 0"<<endl;

    return 0;
}   