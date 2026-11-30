import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/s/sq3ozeyzk.css';
import '../../css/x/xyvyo9b_t.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="sq3ozeyzk"/><path class="xyvyo9b_t"/></g>`,
		"fallback": "kubai-line:pilcrow-right",
	});
}

export default Component;
