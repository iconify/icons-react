import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/w/w1oxzffcj.css';
import '../../css/k/kv4pzvbhh.css';
import '../../css/x/x1f58ab9q.css';
import '../../css/d/d4l7s105x.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="w1oxzffcj"/><path class="kv4pzvbhh"/><path class="x1f58ab9q"/><path class="d4l7s105x"/></g>`,
		"fallback": "kubai-line:replace-all",
	});
}

export default Component;
