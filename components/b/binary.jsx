import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/a/aqo2us6wj.css';
import '../../css/r/r_1j_9c9j.css';
import '../../css/p/ptt4f9bvb.css';
import '../../css/p/p7rmhqkyj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="aqo2us6wj"/><path class="r_1j_9c9j"/><path class="ptt4f9bvb"/><path class="p7rmhqkyj"/></g>`,
		"fallback": "kubai-line:binary",
	});
}

export default Component;
