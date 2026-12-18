import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/g/gxalxpbjr.css';
import '../../css/e/epqwcybhd.css';
import '../../css/p/prc88psuw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="gxalxpbjr"/><path class="epqwcybhd"/><path class="prc88psuw"/></g>`,
		"fallback": "kubai-line:croissant",
	});
}

export default Component;
