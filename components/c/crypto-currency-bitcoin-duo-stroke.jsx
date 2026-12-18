import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/ilg8zst8k.css';
import '../../css/j/jt72c2bga.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ilg8zst8k"/><path class="jt72c2bga"/>`,
		"fallback": "pikaicons:crypto-currency-bitcoin-duo-stroke",
	});
}

export default Component;
