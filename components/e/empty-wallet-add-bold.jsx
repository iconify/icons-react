import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/p/prz24uk6j.css';
import '../../css/h/hbf1txp5k.css';
import '../../css/x/xxq9kxbeg.css';
import '../../css/u/uif9bixlc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="prz24uk6j"/><path class="hbf1txp5k"/><path class="xxq9kxbeg"/><path class="uif9bixlc"/></g>`,
		"fallback": "fmicon:empty-wallet-add-bold",
	});
}

export default Component;
