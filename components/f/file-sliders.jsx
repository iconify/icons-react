import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/e/en-edvioi.css';
import '../../css/y/yr8pxqbhx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="en-edvioi"/><path class="yr8pxqbhx"/></g>`,
		"fallback": "vadivam:file-sliders",
	});
}

export default Component;
