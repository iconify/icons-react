import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/n/n80wuvuxp.css';
import '../../css/z/znlo4j4ta.css';
import '../../css/c/cppgcnbkj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="n80wuvuxp wm-k"/><path class="wm-a znlo4j4ta"/><path class="cppgcnbkj wm-s"/></g>`,
		"fallback": "withicons-bauhaus:cloud-moon-rain",
	});
}

export default Component;
