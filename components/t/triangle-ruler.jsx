import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/u/uoknh195u.css';
import '../../css/u/u8571ubrr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="uoknh195u"/><path class="u8571ubrr"/></g>`,
		"fallback": "kubai-line:triangle-ruler",
	});
}

export default Component;
