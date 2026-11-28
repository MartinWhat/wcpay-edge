import { AssetIcon, ProviderIcon } from "./crypto-icon";

export function NetworkLabel({
	displayName,
	network,
}: {
	displayName?: string;
	network: string;
}) {
	const name = displayName?.trim() || network;
	if (network.trim().toLowerCase() === "alipay")
		return <ProviderLabel kind="fiat" name={name} provider={network} />;
	return (
		<AssetLabel
			label={name}
			network={network}
			symbol=""
		/>
	);
}

export function ProviderLabel({
	kind,
	name,
	provider,
}: {
	kind: "exchange" | "wallet" | "fiat";
	name: string;
	provider: string;
}) {
	return (
		<span className="flex min-w-0 items-center gap-2">
			<span className="flex size-5 shrink-0 items-center justify-center overflow-hidden rounded-full bg-muted">
				<ProviderIcon
					className="size-5 rounded-full object-contain"
					height={20}
					kind={kind}
					provider={provider}
					width={20}
				/>
			</span>
			<span className="truncate">{name}</span>
		</span>
	);
}

export function AssetLabel({
	contractAddress,
	label,
	network,
	networkIndependent,
	symbol,
}: {
	contractAddress?: string | null;
	label: string;
	network: string;
	networkIndependent?: boolean;
	symbol?: string;
}) {
	const assetSymbol = symbol ?? label.split(" · ")[0];
	const isAlipayCny =
		network.trim().toLowerCase() === "alipay" &&
		assetSymbol.trim().toUpperCase() === "CNY";
	return (
		<span className="flex min-w-0 items-center gap-2">
			<span className="flex size-5 shrink-0 items-center justify-center overflow-hidden rounded-full bg-muted">
				{isAlipayCny ? (
					<span aria-hidden="true" className="font-medium text-sm">
						{"\u00a5"}
					</span>
				) : (
					<AssetIcon
						className="size-5 rounded-full object-contain"
						contractAddress={contractAddress}
						height={20}
						network={network}
						networkIndependent={networkIndependent}
						symbol={assetSymbol}
						width={20}
					/>
				)}
			</span>
			<span className="truncate">{label}</span>
		</span>
	);
}
