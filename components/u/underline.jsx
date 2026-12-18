import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/u/ucsuadk4m.css';
import '../../css/t/tnrvpm1up.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="ucsuadk4m"/><path class="tnrvpm1up"/></g>`,
		"fallback": "kubai-line:underline",
	});
}

export default Component;
