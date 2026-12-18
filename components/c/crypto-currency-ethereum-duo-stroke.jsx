import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/b/bkbd6gbrr.css';
import '../../css/p/pd6e0tbfj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="bkbd6gbrr"/><path class="pd6e0tbfj"/>`,
		"fallback": "pikaicons:crypto-currency-ethereum-duo-stroke",
	});
}

export default Component;
