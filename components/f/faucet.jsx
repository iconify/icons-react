import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/s/s95wxm2ms.css';
import '../../css/g/gh5uudfrv.css';
import '../../css/a/af5aymb9x.css';
import '../../css/y/y8huqdkpn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="s95wxm2ms"/><path class="gh5uudfrv"/><path class="af5aymb9x"/><path class="y8huqdkpn"/></g>`,
		"fallback": "kubai-line:faucet",
	});
}

export default Component;
