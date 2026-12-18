import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/w/ws8mtb88u.css';
import '../../css/d/dq7wickru.css';
import '../../css/r/rhqh2tdnv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="ws8mtb88u"/><path class="dq7wickru"/><path class="rhqh2tdnv"/></g>`,
		"fallback": "kubai-line:tape-measure",
	});
}

export default Component;
