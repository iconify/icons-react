import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/k/kbq7fmben.css';
import '../../css/i/i32v7c69j.css';
import '../../css/m/mgq_4abir.css';
import '../../css/r/rmxczyt9g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="kbq7fmben"/><path class="i32v7c69j"/><path class="mgq_4abir"/><path class="rmxczyt9g"/></g>`,
		"fallback": "kubai-line:earbuds",
	});
}

export default Component;
