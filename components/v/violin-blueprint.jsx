import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/s9nmekbvz.css';
import '../../css/c/cxvh0bckh.css';
import '../../css/p/p3hvh1y7f.css';
import '../../css/o/o3ggb2czz.css';
import '../../css/r/rh1f8ibqm.css';
import '../../css/j/ji9zcmdem.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="s9nmekbvz"><path class="cxvh0bckh wm-deco"/><path class="p3hvh1y7f wm-deco"/><path class="o3ggb2czz wm-deco"/><path class="rh1f8ibqm wm-k"/><path class="ji9zcmdem wm-a"/></g>`,
		"fallback": "withicons:violin-blueprint",
	});
}

export default Component;
