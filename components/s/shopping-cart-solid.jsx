import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/zb9zubt2z.css';
import '../../css/m/m2dscqbnj.css';
import '../../css/c/ca0txygcm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="zb9zubt2z"/><path class="m2dscqbnj"/><path class="ca0txygcm"/>`,
		"fallback": "pikaicons:shopping-cart-solid",
	});
}

export default Component;
