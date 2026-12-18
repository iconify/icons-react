import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/c/cqdwji15h.css';
import '../../css/u/u0q7-st5b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="cqdwji15h"/><path class="u0q7-st5b"/></g>`,
		"fallback": "kubai-line:thermometer-medical",
	});
}

export default Component;
