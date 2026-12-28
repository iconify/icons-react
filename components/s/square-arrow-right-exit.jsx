import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/f/fdpxz4bby.css';
import '../../css/m/mdut99bxr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="fdpxz4bby"/><path class="mdut99bxr"/></g>`,
		"fallback": "vadivam:square-arrow-right-exit",
	});
}

export default Component;
