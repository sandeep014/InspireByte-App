import axios from "axios"
import { response } from "express"

const docs = {
    method: 'post',
    action,
    description: ''
  }
async function getToken_refresh(key, secret, refreshToken) {
    try{
        const url = 'https://account-d.docusign.com/oauth/token'
        const header = {
            headers: {
                'Content-Type':'application/x-www-form-urlencoded',
                'Authorization':'Basic '+Buffer.from(`${key}:${secret}`).toString("base64")
            }
        }
        const params = new URLSearchParams()
        params.append('grant_type','refresh_token')
        params.append('refresh_token',refreshToken)
        const req = await axios.post(url, params, header)
        return {
          'token':req.data.access_token,
          'refresh_token': req.data.refresh_token
        }
    }
    catch(e){
        console.log(e)
    }
}

async function getToken_code(key, secret, code) {
    try{
        const url = 'https://account-d.docusign.com/oauth/token'
        const header = {
            headers: {
                'Content-Type':'application/x-www-form-urlencoded',
                'Authorization':'Basic '+Buffer.from(`${key}:${secret}`).toString("base64")
            }
        }
        const params = new URLSearchParams()
        params.append('grant_type','authorization_code')
        params.append('code',code)

        const req = await axios.post(url, params, header)
        console.log(req.data)
        
        return {
          'token': req.data.access_token,
          'refresh_token': req.data.refresh_token
        }
    }
    catch(e){
        console.log(e)
    }

}

async function getUrl(token){
    try{
        const uri = 'https://account-d.docusign.com/oauth/userinfo'
        const header = {
            headers: {
                'Content-Type':'application/x-www-form-urlencoded',
                'Authorization':'Bearer '+token
            }
        }
        const req = await axios.get(uri, header)
        return {'url' : req.data.accounts[0].base_uri}
    }
    catch(e){
        console.log(e)
    }
}


async function requestSignature(token, uri){
    const header = {
        headers: {
          'Authorization':'Bearer '+token
        }
    }
    const signature_req_params = {
        templateId: "f7613c59-bc00-4fd8-b932-d743c7845b03",  //template_id,
        emailSubject: "Testing", //email_subject,
        templateRoles: [
            {
                email: "bot.sandeep@gmail.com", //seller_email,
                name: "Developer Test", //seller_name,
                roleName: "Seller",
                tabs:{
                  companyTabs:[
                    {
                      tabLabel:"Company Name",
                      value: "EZ Homes" //company_name
                    }
                  ],
                  textTabs: [
                    {
                      tabLabel: "Date Signed",
                      value: "2021-03-06" //date_signed
                    },
                    {
                      tabLabel: "Full name",
                      value: "Developer Test" //seller_name
                    },
                    {
                      tabLabel: "Email",
                      value: "bot.sandeep@gmail.com" //seller_email
                    },
                    {
                      tabLabel: "Phone Number",
                      value: "1234567890" //phone_number
                    },
                    {
                      tabLabel: "Property address",
                      value: "test street address" //property_address
                    },
                    {
                      tabLabel: "Purchase Price",
                      value:  "1,000" //purchase_price
                    },
                    {
                      tabLabel: "Earnest Money",
                      value: "100" //earnest_money
                    },
                    {
                      tabLabel: "Closing Date",
                      value: "2021-03-20" //closing_date
                    },
                    {
                      tabLabel: "Escrow Agent",
                      value: "Testing" //escrow_agent
                    },
                    {
                      tabLabel: "Other",
                      value: "Testing 123" //other
                    },
                    {
                      tabLabel: "Due Diligence Period",
                      value: "45" //dueDiligencePeriod
                    },

                  ],
                  checkboxTabs: [
                    {
                      tabLabel: "Refrigerator",
                      value: "on" //refrigerator
                    },
                    {
                      tabLabel: "Washer",
                      value: "on" //washer
                    },
                    {
                      tabLabel: "Dryer",
                      value: "on" //dryer
                    },


                    {
                      tabLabel: "Seller",
                      value: "on" //Seller
                    },
                    {
                      tabLabel: "Buyer",
                      value: "on" //Buyer
                    }
                  ]
                }
            },
            {
              email: "bot.sandeep@gmail.com", //seller_email,
              name: "Developer Test", //seller_name,
              roleName:"Seller",
              "Full Name": "Developer Test" //seller_name
            }
        ],
        status: "sent"
    }
    try{
        const req = await axios.post(`${uri}/restapi/v2.1/accounts/13072031/REMOVEDelopes`,signature_req_params, header)
        return req.data
    }
    catch(e){
        console.log(e)
    }
}

async function action(req, res) {
    const key = req.body.key
    const code = req.body.code
    const secret = req.body.secret
    const refreshToken = req.body.refreshToken
    let token = ''
    let url = ''
    let response_data = {}
    if(code){
        const req = await getToken_code(key, secret, code)
        token = req.token
        response_data['refresh_token'] = req.refresh_token
    }
    if(refreshToken){
        const req = await getToken_refresh(key, secret, refreshToken)
        token = req.token
        response_data['refresh_token'] = req.refresh_token
    }
    if(token){
        const req = await getUrl(token)
        url = req.url
    }
    if(token && url){
        const req = await requestSignature(token, url)
        response_data['REMOVEDelopeId'] = req.REMOVEDelopeId
        response_data['REMOVED_url'] = req.uri
        response_data['statusDateTime'] = req.statusDateTime
        response_data['status'] = req.status
        res.send(response_data)
    }
}

export default docs