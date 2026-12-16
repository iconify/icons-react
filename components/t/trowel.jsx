import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/t/tba5z8bpb.css';
import '../../css/o/opcmpfbau.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="tba5z8bpb"/><path class="opcmpfbau"/></g>`,
		"fallback": "lucide:trowel",
	});
}

export default Component;
