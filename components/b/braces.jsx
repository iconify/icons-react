import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/v/vjxuh2b2a.css';
import '../../css/q/qu675vjvu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="vjxuh2b2a"/><path class="qu675vjvu"/></g>`,
		"fallback": "kubai-line:braces",
	});
}

export default Component;
