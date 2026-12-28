import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/j/j7uans1_d.css';
import '../../css/f/f7b0g1b4y.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="j7uans1_d"/><path class="f7b0g1b4y"/></g>`,
		"fallback": "vadivam:globe-code",
	});
}

export default Component;
