import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/a/a0oxbabct.css';
import '../../css/v/v2slonbjn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="a0oxbabct"/><path class="v2slonbjn"/></g>`,
		"fallback": "kubai-line:iron",
	});
}

export default Component;
