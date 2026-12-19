import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/t/tyefmdbgl.css';
import '../../css/m/mupbi1png.css';
import '../../css/l/l5jze0m1o.css';
import '../../css/f/f6_6dkbxn.css';
import '../../css/f/fw3rzor5u.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="tyefmdbgl"/><path class="mupbi1png"/><path class="l5jze0m1o"/><path class="f6_6dkbxn"/><path class="fw3rzor5u"/></g>`,
		"fallback": "fmicon:note-2-twotone",
	});
}

export default Component;
