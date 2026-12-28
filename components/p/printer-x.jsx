import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/k/k0cia74zj.css';
import '../../css/h/haoh7ob3y.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="k0cia74zj"/><path class="haoh7ob3y"/></g>`,
		"fallback": "vadivam:printer-x",
	});
}

export default Component;
