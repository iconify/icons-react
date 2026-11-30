import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/b/bsz47hp4w.css';
import '../../css/h/h9qe0ib-l.css';
import '../../css/a/a0ne5_bmn.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><clipPath id="SVGe5rXre9B" clipPathUnits="userSpaceOnUse"><path class="bsz47hp4w"/></clipPath></defs><path class="h9qe0ib-l"/><g clip-path="url(#SVGe5rXre9B)"><path class="a0ne5_bmn"/></g></g>`,
		"fallback": "kubai-duotone:tennis-ball",
	});
}

export default Component;
