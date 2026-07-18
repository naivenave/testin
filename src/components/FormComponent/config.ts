export const formConfig = [{
    id: "bankName",
    label: "Bank Name",
    name: 'bankName',
    type: 'text',
    placeholder: 'Please enter the name of bank',
    required: true,
    validity: [
        {
            regex: '^[a-zA-Z ]*$',
            errorMessage: "Please enter bank name in characters without hyphen"
        }
    ]
},
{
    id: "accountNumber",
    label: "FD Account Number",
    name: 'accountNumber',
    type: 'text',
    placeholder: 'Please enter FD account number',
    validity: [
        {
            regex: '^[0-9]+$',
            errorMessage: "Please enter value withhout any special character"
        }
    ]
},
{
    id: "createdDate",
    label: "Starting Date",
    name: 'createdDate',
    type: 'date',
    placeholder: 'Please enter the creation date',
},
{
    id: "maturityDate",
    label: "Maturity Date",
    name: 'maturityDate',
    type: 'date',
    placeholder: 'Please enter the Maturity Date',
},
{
    id: "principalAmount",
    label: "Principal Amount",
    name: 'principalAmount',
    type: 'text',
    placeholder: 'Please enter the Principal Amount',
    validity: [
        {
            regex: '^[0-9]+$',
            errorMessage: "Please enter value withhout any special character"
        }
    ]
},
{
    id: "maturityAmount",
    label: "Maturity Amount",
    name: 'maturityAmount',
    type: 'text',
    placeholder: 'Please enter the Maturity Amount',
    validity: [
        {
            regex: '^[0-9]+$',
            errorMessage: "Please enter value withhout any special character"
        }
    ]
}
]