import { LightningElement } from 'lwc';
//import myStyles from '@salesforce/resourceUrl/myStyles';
import { loadStyle } from 'lightning/platformResourceLoader';
import myStaticStyles from '@salesforce/resourceUrl/myStaticStyles';


export default class uswdsFirstLWC extends LightningElement {
    connectedCallback() {
        loadStyle(this, myStaticStyles);
    }
    
    name = 'Chris';
    company = 'myCo';
    designation = 'Founder';
    salary = '$1000';


}