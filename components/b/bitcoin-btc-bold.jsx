import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/u/ua7maqfvr.css';
import '../../css/d/d9ar_0bek.css';
import '../../css/s/s-ezmqy0p.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="ua7maqfvr"/><path class="d9ar_0bek"/><path class="s-ezmqy0p"/></g>`,
		"fallback": "fmicon:bitcoin-btc-bold",
	});
}

export default Component;
