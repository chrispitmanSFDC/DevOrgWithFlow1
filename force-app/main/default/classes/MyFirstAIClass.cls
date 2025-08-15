public with sharing class MyFirstAIClass {
    public MyFirstAIClass() {

    }
    public List<Contact> getContactsByAccount(Account acct) {
        return [SELECT Id, FirstName, LastName FROM Contact WHERE AccountId = :acct.Id];
    }

}