import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nbk05b36b.css';
import '../../css/n/nv9qcacyl.css';
import '../../css/z/z4stmcc_h.css';
import '../../css/y/yblqqubut.css';
import '../../css/o/olhy5zbmo.css';
import '../../css/w/w-kfylbhz.css';

const viewBox = {"width":640,"height":480};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<defs><clipPath id="SVGSJkC5dXi"><path class="nbk05b36b"/></clipPath></defs><g clip-path="url(#SVGSJkC5dXi)" transform="scale(.9375)" class="nv9qcacyl"><path class="z4stmcc_h"/><path class="yblqqubut"/><path class="olhy5zbmo"/><path class="w-kfylbhz"/></g>`,
		"fallback": "flag:sd-4x3",
	});
}

export default Component;
