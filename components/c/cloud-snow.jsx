import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/y/y3l35tb3y.css';
import '../../css/y/y1otbve5h.css';
import '../../css/f/f5cgn1bqz.css';
import '../../css/f/fwemd0bco.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="y3l35tb3y"/><path class="y1otbve5h"/><path class="f5cgn1bqz"/><path class="fwemd0bco"/></g>`,
		"fallback": "kubai-duotone:cloud-snow",
	});
}

export default Component;
