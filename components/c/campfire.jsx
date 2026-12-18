import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/i/i4u0gqb4a.css';
import '../../css/u/u6pbk-rnf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="i4u0gqb4a"/><path class="u6pbk-rnf"/></g>`,
		"fallback": "kubai-line:campfire",
	});
}

export default Component;
