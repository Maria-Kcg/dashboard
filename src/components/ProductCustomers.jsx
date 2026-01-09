
const customers = [
    {
        name: "Jane Cooper", company: "Microsoft", phone: "(225) 555-0118", email: "jane@microsoft.com", country: "United States", status: "Active"
    },
    {
        name: "Floyd Miles", company: "Yahoo", phone: "(205) 555-0100", email: "floyd@yahoo.com", country: "Kiribati", status: "Inactive"
    },
    {
        name: "Ronald Richards", company: "Adobe", phone: "(302) 555-0107", email: "ronald@adobe.com", country: "Israel", status: "Inactive"
    },
    {
        name: "Marvin McKinney", company: "Tesla", phone: "(252) 555-0126", email: "marvin@tesla.com", country: "Iran", status: "Active"
    },
    {
        name: "Jerome Bell", company: "Google", phone: "(629) 555-0129", email: "jerome@google.com", country: "Réunion", status: "Active"
    },
    {
        name: "Kathryn Murphy", company: "Microsoft", phone: "(406) 555-0120", email: "kathryn@microsoft.com", country: "Curaçao", status: "Active"
    },
    {
        name: "Jacob Jones", company: "Yahoo", phone: "(208) 555-0112", email: "jacob@yahoo.com", country: "Brazil", status: "Active"
    },
    {
        name: "Kristin Watson", company: "Facebook", phone: "(704) 555-0127", email: "kristin@facebook.com", country: "Åland Islands", status: "Inactive"
    }
]

function ProductCustomers({ search }) {
    const searchCustomers = customers.filter((customer) => {
        const value = search.toLowerCase();

        return (
            customer.name.toLowerCase().includes(value) ||
            customer.company.toLowerCase().includes(value) ||
            customer.email.toLowerCase().includes(value) ||
            customer.country.toLowerCase().includes(value) ||
            customer.status.toLowerCase().includes(value)
        );
    });

    return (
        <>
            <table className="text-sm w-full border-collapse table-fixe mb-[30px]">
                <thead className="text-[#B5B7C0] text-left border-b border-[#EEEEEE]">
                    <tr>
                        <th className="pb-[14px] pr-[57px]">Customer Name</th>
                        <th className="pb-[14px] pr-[61px]">Company</th>
                        <th className="pb-[14px] pr-[52px]">Phone Number</th>
                        <th className="pb-[14px] pr-[168px]">Email</th>
                        <th className="pb-[14px] pr-[96px]">Country</th>
                        <th className="pb-[14px]">Status</th>
                    </tr>
                </thead>

                <tbody className="font-medium tracking-[-1%]">
                    {
                        searchCustomers.map((customer, index) => (
                            <tr key={index} className="border-b border-[#EEEEEE]">
                                <td className="py-[22px]">{customer.name}</td>
                                <td className="py-[22px]">{customer.company}</td>
                                <td className="py-[22px]">{customer.phone}</td>
                                <td className="py-[22px]">{customer.email}</td>
                                <td className="py-[22px]">{customer.country}</td>
                                <td className="py-[22px]">
                                    <span className={customer.status === "Active" ?
                                        "text-[#008767] bg-[#16C09861] rounded-[4px] border-2 border-[#00B087] px-[18px] py-[4px]" :
                                        "text-[#DF0404] bg-[#FFC5C5] rounded-[4px] border-2  border-[#DF0404] px-[12px] py-[4px] "}>
                                        {customer.status}
                                    </span>
                                </td>
                            </tr>
                        ))
                    }
                </tbody>
            </table>
        </>
    )
}

export default ProductCustomers