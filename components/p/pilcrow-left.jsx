import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/s/sq3ozeyzk.css';
import '../../css/p/p2xzph4pt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="sq3ozeyzk"/><path class="p2xzph4pt"/></g>`,
		"fallback": "kubai-line:pilcrow-left",
	});
}

export default Component;
