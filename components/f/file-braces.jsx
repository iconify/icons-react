import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/g/g-tx3-b5e.css';
import '../../css/i/izh03obxx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="g-tx3-b5e"/><path class="izh03obxx"/></g>`,
		"fallback": "vadivam:file-braces",
	});
}

export default Component;
