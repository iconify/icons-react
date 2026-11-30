import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/r/rdg4cvwiz.css';
import '../../css/r/rp4mxxxex.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="rdg4cvwiz"/><path class="rp4mxxxex"/></g>`,
		"fallback": "kubai-line:arrow-right-from-line",
	});
}

export default Component;
