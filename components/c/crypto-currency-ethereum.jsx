import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/zh_xebbcb.css';
import '../../css/q/qe3aczbcu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="zh_xebbcb"/><path class="qe3aczbcu"/>`,
		"fallback": "pikaicons:crypto-currency-ethereum",
	});
}

export default Component;
