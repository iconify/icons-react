import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/e/e2d0vwbqo.css';
import '../../css/h/hxq_u1bpu.css';
import '../../css/s/sk3h7-bhr.css';
import '../../css/h/hbskp4bio.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="e2d0vwbqo"/><path class="hxq_u1bpu"/><path class="sk3h7-bhr"/><path class="hbskp4bio"/></g>`,
		"fallback": "kubai-line:sticky-note",
	});
}

export default Component;
