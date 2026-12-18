import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hkhfkulpd.css';
import '../../css/q/qx62ifapo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="hkhfkulpd"/><path class="qx62ifapo"/>`,
		"fallback": "pikaicons:crypto-currency-solana-duo-stroke",
	});
}

export default Component;
