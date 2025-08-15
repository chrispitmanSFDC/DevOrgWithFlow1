import { LightningElement, api, wire } from 'lwc';
import getContacts from '@salesforce/apex/contactController.getContacts';
import { getRecord } from 'lightning/uiRecordApi';
export default class WireApexDemo extends LightningElement {
    @api recordId;

    @wire(getRecord, { recordId: '$recordId', fields: 'Account.Name' })
    record;
    contacts;
    error;
    
    @wire(getContacts, { accId: '$recordId' })
    wiredGetContact({ error, data }) {
        if (data) {
            this.contacts = data;
            this.error = undefined;
        } else if (error) {
            this.contacts = undefined;
            this.error = error;
        }
    }

    get name() {
        return this.record.data ? this.record.data.fields.Name.value : '';
    }
}