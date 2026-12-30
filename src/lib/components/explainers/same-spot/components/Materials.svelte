<!--
	@component
	Brick, stone, thatch, light and smoke for every picture on the page, kept in
	one place because a gradient in a hidden picture stops working in the others.
-->
<svg width="0" height="0" aria-hidden="true">
	<defs>
		<pattern id="same-spot-brick" width="5" height="3" patternUnits="userSpaceOnUse">
			<path d="M0 .1H5M0 1.6H5M1 0V1.6M3.5 1.6V3" stroke="#2a1612" stroke-width=".22" opacity=".42" />
			<rect x="1.2" y=".3" width="2" height="1.1" fill="#fff" opacity=".07" />
			<rect x="3.7" y="1.8" width="1.2" height="1" opacity=".12" />
		</pattern>
		<pattern id="same-spot-stone" width="9" height="6" patternUnits="userSpaceOnUse">
			<path d="M0 0H9M0 3H9M3 0V3M7 3V6M1 3V6" stroke="#2a2018" stroke-width=".25" opacity=".3" />
			<rect x="3.3" y=".3" width="5" height="2.4" fill="#fff" opacity=".08" />
			<rect x="1.3" y="3.3" width="5" height="2.4" opacity=".06" />
		</pattern>
		<pattern id="same-spot-slate" width="4" height="3" patternUnits="userSpaceOnUse">
			<path d="M0 .1H4M0 1.6H4M1 0V1.6M3 1.6V3" stroke="#10141c" stroke-width=".22" opacity=".45" />
		</pattern>
		<pattern id="same-spot-thatch" width="3" height="5" patternUnits="userSpaceOnUse">
			<path d="M.4 0L.8 5M1.6 0L1.4 4M2.5 1L2.8 5" stroke="#3a2a12" stroke-width=".3" opacity=".35" />
		</pattern>
		<pattern id="same-spot-corn" width="3" height="4" patternUnits="userSpaceOnUse">
			<path d="M.5 4V.6M1.6 4V1.4M2.5 4V.9" stroke="#7a5a18" stroke-width=".35" opacity=".4" />
			<path d="M.8 1.6V.4M1.9 2.2V1.1M2.8 1.8V.6" stroke="#fff3c0" stroke-width=".4" opacity=".6" />
		</pattern>
		<linearGradient id="same-spot-sky" gradientUnits="userSpaceOnUse" x1="0" y1="-60" x2="0" y2="190">
			<stop offset="0" stop-color="#6fa9d2" />
			<stop offset=".6" stop-color="#b9d9e6" />
			<stop offset="1" stop-color="#f6ead0" />
		</linearGradient>
		<radialGradient id="same-spot-sun" gradientUnits="userSpaceOnUse" cx="16" cy="38" r="260">
			<stop offset="0" stop-color="#fff3cf" stop-opacity=".85" />
			<stop offset="1" stop-color="#fff3cf" stop-opacity="0" />
		</radialGradient>
		<radialGradient id="same-spot-cloud" cx=".32" cy=".3" r=".75">
			<stop offset="0" stop-color="#fff" />
			<stop offset=".6" stop-color="#eef3f5" />
			<stop offset="1" stop-color="#c3d3dd" />
		</radialGradient>
		<radialGradient id="same-spot-smoke" cx=".42" cy=".4">
			<stop offset="0" stop-color="#77747a" stop-opacity=".85" />
			<stop offset=".55" stop-color="#66636a" stop-opacity=".5" />
			<stop offset="1" stop-color="#66636a" stop-opacity="0" />
		</radialGradient>
		<radialGradient id="same-spot-smog">
			<stop offset="0" stop-color="#5f5a5c" stop-opacity=".36" />
			<stop offset=".5" stop-color="#5f5a5c" stop-opacity=".16" />
			<stop offset="1" stop-color="#5f5a5c" stop-opacity="0" />
		</radialGradient>
		<linearGradient id="same-spot-pall" gradientUnits="userSpaceOnUse" x1="0" y1="-40" x2="0" y2="200">
			<stop offset="0" stop-color="#5d5652" stop-opacity=".62" />
			<stop offset=".6" stop-color="#94806a" stop-opacity=".62" />
			<stop offset=".88" stop-color="#7a6a5c" stop-opacity=".26" />
			<stop offset="1" stop-color="#7a6a5c" stop-opacity=".08" />
		</linearGradient>
		<linearGradient id="same-spot-face" x1="0" y1="0" x2="1" y2="1">
			<stop offset="0" stop-color="#fff0cf" stop-opacity=".22" />
			<stop offset=".6" stop-color="#fff0cf" stop-opacity="0" />
			<stop offset="1" stop-color="#1d2438" stop-opacity=".2" />
		</linearGradient>
		<linearGradient id="same-spot-column">
			<stop offset="0" stop-color="#fff0cf" stop-opacity=".34" />
			<stop offset=".35" stop-color="#fff0cf" stop-opacity="0" />
			<stop offset="1" stop-color="#1d2438" stop-opacity=".55" />
		</linearGradient>
		<linearGradient id="same-spot-depth" x1="0" y1="0" x2="0" y2="1">
			<stop offset="0" stop-color="#1d2438" stop-opacity=".28" />
			<stop offset=".5" stop-color="#1d2438" stop-opacity="0" />
			<stop offset="1" stop-color="#fff0cf" stop-opacity=".14" />
		</linearGradient>
		<linearGradient id="same-spot-ground" x1="0" y1="0" x2="0" y2="1">
			<stop offset="0" stop-color="#fff0cf" stop-opacity=".2" />
			<stop offset=".5" stop-color="#fff0cf" stop-opacity="0" />
			<stop offset="1" stop-color="#1d2438" stop-opacity=".2" />
		</linearGradient>
	</defs>
</svg>

<style>
	svg {
		position: absolute;
	}
</style>
