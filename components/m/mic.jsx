import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/p/pzvx2lqad.css';
import '../../css/w/wlr-a6bzt.css';
import '../../css/i/i96_nunpv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="pzvx2lqad"/><path class="wlr-a6bzt"/><path class="i96_nunpv"/></g>`,
		"fallback": "kubai-line:mic",
	});
}

export default Component;
