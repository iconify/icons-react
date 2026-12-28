import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/n/nxk-zobau.css';
import '../../css/l/lx9_8udvy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="nxk-zobau"/><path class="lx9_8udvy"/></g>`,
		"fallback": "vadivam:image-exclamation-point",
	});
}

export default Component;
