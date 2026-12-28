import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/s/sr_xucbqf.css';
import '../../css/t/t87v2blir.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="sr_xucbqf"/><path class="t87v2blir"/></g>`,
		"fallback": "vadivam:circle-dollar-sign-off",
	});
}

export default Component;
