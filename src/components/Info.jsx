"use client"
import { formatUnits, parseUnits } from "viem"
import { useAccount, useBalance } from "wagmi"

// Info component
const Info = () => {
    const { address } = useAccount()
    const { data: balance } = useBalance({ address })
    return (
        <div>
            <h1>Info</h1>
            <p>Address: {address}</p>
            {
                balance && <div>ETH Balance: {balance.value} ------- formatted{formatUnits(balance?.value, 18)}</div>
            }
        </div>
    )
}

export default Info