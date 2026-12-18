import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/f/fbs98rbdm.css';
import '../../css/n/nqgng_b3e.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="fbs98rbdm"/><path class="nqgng_b3e"/></g>`,
		"fallback": "kubai-line:rotate-ccw",
	});
}

export default Component;
