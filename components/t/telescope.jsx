import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/n/nol7905ur.css';
import '../../css/r/rx09ly27c.css';
import '../../css/e/el03pypkk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="nol7905ur"/><path class="rx09ly27c"/><path class="el03pypkk"/></g>`,
		"fallback": "kubai-line:telescope",
	});
}

export default Component;
