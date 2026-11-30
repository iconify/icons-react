import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/s/sd5ojpbvm.css';
import '../../css/d/dsnhrp1wa.css';
import '../../css/j/ja5j19ffm.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><clipPath id="SVGmemmKeis" clipPathUnits="userSpaceOnUse"><path class="sd5ojpbvm"/></clipPath></defs><path transform="translate(-.664 -.664)scale(1.083)" class="dsnhrp1wa"/><g clip-path="url(#SVGmemmKeis)" transform="translate(-.664 -.664)scale(1.083)"><path class="ja5j19ffm"/></g></g>`,
		"fallback": "kubai-duotone:send-horizontal",
	});
}

export default Component;
