import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/m/mpl46bcjr.css';
import '../../css/i/iphwh6h1s.css';
import '../../css/n/n5k6rnmnw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="mpl46bcjr"/><path class="iphwh6h1s"/><path class="n5k6rnmnw"/></g>`,
		"fallback": "kubai-line:more-horizontal",
	});
}

export default Component;
