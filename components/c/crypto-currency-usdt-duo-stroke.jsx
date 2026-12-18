import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/e/e-x3usbaq.css';
import '../../css/u/u0r5mc24h.css';
import '../../css/k/ko4kiwbzx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="e-x3usbaq"/><path class="u0r5mc24h"/><path class="ko4kiwbzx"/>`,
		"fallback": "pikaicons:crypto-currency-usdt-duo-stroke",
	});
}

export default Component;
