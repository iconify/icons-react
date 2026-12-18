import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/y/yo4kui-hj.css';
import '../../css/g/gj7afbdyj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="yo4kui-hj"/><path class="gj7afbdyj"/></g>`,
		"fallback": "kubai-line:minimize",
	});
}

export default Component;
