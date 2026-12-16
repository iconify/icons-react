import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/i/iwfxqczxo.css';
import '../../css/i/ib-h-7b7s.css';
import '../../css/w/w9yz68-by.css';
import '../../css/m/mxy60jb5k.css';
import '../../css/n/nx8ep3uil.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="iwfxqczxo wm-shadow"/><path class="ib-h-7b7s wm-shadow"/><path class="w9yz68-by"/><path class="mxy60jb5k"/><path class="nx8ep3uil wm-s"/></g>`,
		"fallback": "withicons-brutal:shopping-cart-x",
	});
}

export default Component;
