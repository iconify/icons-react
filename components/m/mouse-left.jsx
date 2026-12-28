import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/c/cgsyxzbfs.css';
import '../../css/h/h1ze670jf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="cgsyxzbfs"/><path class="h1ze670jf"/></g>`,
		"fallback": "vadivam:mouse-left",
	});
}

export default Component;
