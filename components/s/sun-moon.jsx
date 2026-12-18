import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/f/fk36wnbfp.css';
import '../../css/d/dab8x6myj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="fk36wnbfp"/><path class="dab8x6myj"/></g>`,
		"fallback": "kubai-line:sun-moon",
	});
}

export default Component;
