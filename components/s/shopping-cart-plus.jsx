import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/k/kelg13_-n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="kelg13_-n"/>`,
		"fallback": "qingicon:shopping-cart-plus",
	});
}

export default Component;
