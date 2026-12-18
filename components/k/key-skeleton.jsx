import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/o/oonb0epkc.css';
import '../../css/o/oo1llab4x.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="oonb0epkc"/><path class="oo1llab4x"/></g>`,
		"fallback": "kubai-line:key-skeleton",
	});
}

export default Component;
