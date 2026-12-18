import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/t/tutbvwokj.css';
import '../../css/v/v51ms4goo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="tutbvwokj"/><path class="v51ms4goo"/></g>`,
		"fallback": "kubai-line:phone-log",
	});
}

export default Component;
