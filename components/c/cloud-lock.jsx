import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/v/vl385957z.css';
import '../../css/m/m4o4wglwg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="vl385957z"/><path class="m4o4wglwg"/></g>`,
		"fallback": "kubai-line:cloud-lock",
	});
}

export default Component;
