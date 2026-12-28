import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/c/ckd7-wfzm.css';
import '../../css/q/q0rcp63_d.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="ckd7-wfzm"/><path class="q0rcp63_d"/></g>`,
		"fallback": "kubai-line:phone-log",
	});
}

export default Component;
