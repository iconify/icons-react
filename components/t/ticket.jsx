import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/n/n8beaybyr.css';
import '../../css/l/lzh70itqd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="n8beaybyr"/><path class="lzh70itqd"/></g>`,
		"fallback": "kubai-line:ticket",
	});
}

export default Component;
