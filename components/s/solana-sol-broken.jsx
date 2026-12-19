import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/in1dviszv.css';
import '../../css/g/gy9uc8bmc.css';
import '../../css/u/ukflb2bir.css';
import '../../css/e/e0u20ybde.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="in1dviszv"><path class="gy9uc8bmc"/><path class="ukflb2bir"/><path class="e0u20ybde"/></g>`,
		"fallback": "fmicon:solana-sol-broken",
	});
}

export default Component;
