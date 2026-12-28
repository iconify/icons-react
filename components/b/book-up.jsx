import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/h/hxavqbb5n.css';
import '../../css/z/zlwybyjhw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="hxavqbb5n"/><path class="zlwybyjhw"/></g>`,
		"fallback": "vadivam:book-up",
	});
}

export default Component;
