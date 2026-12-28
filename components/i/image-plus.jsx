import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/f/f7fowxqfi.css';
import '../../css/d/dlrf8xk_e.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="f7fowxqfi"/><path class="dlrf8xk_e"/></g>`,
		"fallback": "vadivam:image-plus",
	});
}

export default Component;
