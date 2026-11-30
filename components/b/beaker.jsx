import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/b/bltstqccr.css';
import '../../css/x/x0tsfw-2d.css';
import '../../css/i/ii-jn2boi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="bltstqccr"/><path class="x0tsfw-2d"/><path class="ii-jn2boi"/></g>`,
		"fallback": "kubai-line:beaker",
	});
}

export default Component;
