"use client"
import { useAccount, useChains, useSwitchChain } from "wagmi"
import styles from '../styles/Home.module.css';

const Switch = () => {
    const { chain, chainId, isConnected } = useAccount()
    const { switchChain } = useSwitchChain()
    const chains = useChains()

    return (
        <div>
            <div>Current ChainId: {chainId}</div>
            <div>Current Chain name: {chain?.name}</div>
            {
                isConnected &&
                <div className={styles.options}>
                    {
                        chains.filter(v => v.id !== chainId).map(v => <button
                            className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
                            onClick={() => switchChain({ chainId: v.id })}
                            key={v.id}>
                            switch to {v.name}
                        </button>)
                    }
                </div>
            }
        </div>
    )
}

export default Switch