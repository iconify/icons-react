import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/b/bsz47hp4w.css';
import '../../css/h/h9qe0ib-l.css';
import '../../css/y/yp-mffwxq.css';
import '../../css/u/uipw4ibsh.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><clipPath id="SVGe5rXre9B" clipPathUnits="userSpaceOnUse"><path class="bsz47hp4w"/></clipPath></defs><path class="h9qe0ib-l"/><g clip-path="url(#SVGe5rXre9B)"><path class="yp-mffwxq"/></g><g clip-path="url(#SVGe5rXre9B)"><path class="uipw4ibsh"/></g></g>`,
		"fallback": "kubai-duotone:globe",
	});
}

export default Component;
