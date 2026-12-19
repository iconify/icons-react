import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/p/pahw_8b0j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="pahw_8b0j"/>`,
		"fallback": "qingicon:shopping-cart-arrow-up",
	});
}

export default Component;
