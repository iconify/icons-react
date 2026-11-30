import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/m/msrg24ijd.css';
import '../../css/i/ix2iojbky.css';
import '../../css/p/pyxblea5z.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="msrg24ijd"/><path class="ix2iojbky"/><path class="pyxblea5z"/></g>`,
		"fallback": "kubai-line:cable-car",
	});
}

export default Component;
