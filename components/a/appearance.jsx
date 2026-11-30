import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/f/f0tetobzf.css';
import '../../css/h/h9qe0ib-l.css';
import '../../css/z/z-g90cbyp.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><clipPath id="SVG31LYHbWc" clipPathUnits="userSpaceOnUse"><path class="f0tetobzf"/></clipPath></defs><path class="h9qe0ib-l"/><g clip-path="url(#SVG31LYHbWc)"><path class="z-g90cbyp"/></g></g>`,
		"fallback": "kubai-duotone:appearance",
	});
}

export default Component;
