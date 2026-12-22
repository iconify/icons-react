import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/c/ccf7drpio.css';
import '../../css/p/pvvvtrbtp.css';
import '../../css/c/cppc_lvvx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="ccf7drpio"/><path class="pvvvtrbtp"/><path class="cppc_lvvx"/></g>`,
		"fallback": "matita:wallet-cards",
	});
}

export default Component;
