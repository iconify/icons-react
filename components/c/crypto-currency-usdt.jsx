import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hmk8rnb6i.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="hmk8rnb6i"/>`,
		"fallback": "pikaicons:crypto-currency-usdt",
	});
}

export default Component;
