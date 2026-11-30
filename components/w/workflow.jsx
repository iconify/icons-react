import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/g/gl0wfnqhm.css';
import '../../css/f/f5jumebxk.css';
import '../../css/q/q3_gnxqqz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="gl0wfnqhm"/><path class="f5jumebxk"/><path class="q3_gnxqqz"/></g>`,
		"fallback": "kubai-line:workflow",
	});
}

export default Component;
