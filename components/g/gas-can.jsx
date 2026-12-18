import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/a/aeb65ub7n.css';
import '../../css/e/eg-g4rqkg.css';
import '../../css/d/dzjv-y51x.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="aeb65ub7n"/><path class="eg-g4rqkg"/><path class="dzjv-y51x"/></g>`,
		"fallback": "kubai-line:gas-can",
	});
}

export default Component;
