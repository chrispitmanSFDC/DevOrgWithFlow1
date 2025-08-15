import { LightningElement } from 'lwc';

export default class renderingListIterator extends LightningElement {
    contacts = [
        {
            id: 3,
            Name: 'Chris Pitman',
            Title: 'SA'
        },
        {
            id: 2,
            Name: 'Julie Pitman',
            Title: 'PM'
        },
        {
            id: 1,
            Name: 'Liz Pitman',
            Title: 'EPM'
        },
    ];
}