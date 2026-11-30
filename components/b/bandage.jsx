import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/h/h62c0gbju.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/k/k7bgnkv9r.css';
import '../../css/i/iahmxzb0o.css';
import '../../css/t/t67agdc5v.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><clipPath id="SVGLVy9ydgI" clipPathUnits="userSpaceOnUse"><path class="h62c0gbju"/></clipPath><mask id="SVGJldDLeXL" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="k7bgnkv9r"/></mask></defs><path transform="translate(-.664 -.664)scale(1.083)" class="iahmxzb0o"/><g mask="url(#SVGJldDLeXL)" transform="translate(-.664 -.664)scale(1.083)"><g clip-path="url(#SVGLVy9ydgI)"><path class="t67agdc5v"/></g></g></g>`,
		"fallback": "kubai-duotone:bandage",
	});
}

export default Component;
