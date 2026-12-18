import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/zr9vd4-ii.css';
import '../../css/m/m77kg4s0w.css';
import '../../css/r/rh-2zr2kf.css';
import '../../css/z/zb9zubt2z.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="zr9vd4-ii"><path class="m77kg4s0w"/><path class="rh-2zr2kf"/></g><path class="zb9zubt2z"/>`,
		"fallback": "pikaicons:shopping-cart-duo-solid",
	});
}

export default Component;
