import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/d/d7y13rb0y.css';
import '../../css/e/eummf7b2b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="d7y13rb0y"/><path class="eummf7b2b"/></g>`,
		"fallback": "kubai-line:shovel",
	});
}

export default Component;
