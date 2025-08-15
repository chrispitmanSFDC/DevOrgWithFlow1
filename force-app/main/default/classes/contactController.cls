public with sharing class contactController {
    @AuraEnabled (cacheable=true)
    public static List<Contact> getContacts(String accId) {
        try {
            return [select AccountId, Id, FirstName, LastName
            from contact 
            where accountid =:accId
            with security_enforced];
        } catch (Exception e) {
            throw new AuraHandledException(e.getMessage());
        }
    }
}