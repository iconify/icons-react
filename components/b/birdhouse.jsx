import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/a/alkaz6bzp.css';
import '../../css/c/cbu_1ib7k.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="alkaz6bzp"/><path class="cbu_1ib7k"/></g>`,
		"fallback": "vadivam:birdhouse",
	});
}

export default Component;
