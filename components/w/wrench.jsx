import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/u/uzkeg5b4a.css';
import '../../css/w/wsfwctbfe.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="uzkeg5b4a"/><path class="wsfwctbfe"/></g>`,
		"fallback": "kubai-line:wrench",
	});
}

export default Component;
