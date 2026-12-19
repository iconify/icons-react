import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/d/dmz5b9sja.css';
import '../../css/c/cnuovxbxi.css';
import '../../css/o/oq4p7byjy.css';
import '../../css/n/nlfqqub6j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="dmz5b9sja"/><path class="cnuovxbxi"/><path class="oq4p7byjy"/><path class="nlfqqub6j"/></g>`,
		"fallback": "fmicon:wallet-check-bulk",
	});
}

export default Component;
