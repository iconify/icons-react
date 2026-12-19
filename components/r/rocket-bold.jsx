import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/fng6irbns.css';
import '../../css/s/s2358m-js.css';
import '../../css/f/ft5dv1b6b.css';
import '../../css/c/cuyn6tgcc.css';
import '../../css/o/o59qh1b3j.css';
import '../../css/y/yp86rinqc.css';
import '../../css/m/m74n0xbyh.css';
import '../../css/r/rpuwpubap.css';
import '../../css/j/js_59fccg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<mask id="SVGdHNO7d2P" width="24" height="24" x="0" y="0" maskUnits="userSpaceOnUse"><rect class="fng6irbns"/><path class="s2358m-js"/></mask><g class="ft5dv1b6b"><g mask="url(#SVGdHNO7d2P)" class="cuyn6tgcc"><path class="o59qh1b3j"/><path class="yp86rinqc"/><path class="m74n0xbyh"/></g><path class="rpuwpubap"/><path class="js_59fccg"/></g>`,
		"fallback": "fmicon:rocket-bold",
	});
}

export default Component;
