import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/y/yi-sqovcb.css';
import '../../css/t/t82v4zb0r.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="yi-sqovcb"/><path class="t82v4zb0r"/></g>`,
		"fallback": "kubai-line:diamond-plus",
	});
}

export default Component;
