import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/p/p89sx7z9m.css';
import '../../css/q/qecgo-b1n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="p89sx7z9m"/><path class="qecgo-b1n"/></g>`,
		"fallback": "fmicon:monero-xmr-outline",
	});
}

export default Component;
