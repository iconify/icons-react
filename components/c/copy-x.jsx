import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/b/bpw9glb3l.css';
import '../../css/v/vrkpbtbcd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="bpw9glb3l"/><path class="vrkpbtbcd"/></g>`,
		"fallback": "vadivam:copy-x",
	});
}

export default Component;
