import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/q/qwwgusctl.css';
import '../../css/h/ha-r35bax.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="qwwgusctl"/><path class="ha-r35bax"/>`,
		"fallback": "pikaicons:shopping-cart-contrast",
	});
}

export default Component;
