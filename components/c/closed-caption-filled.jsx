import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/e/en_l_cb9s.css';
import '../../css/y/yfzwgxx6u.css';
import '../../css/n/n0o7ixb_w.css';
import '../../css/z/zict2q9lv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGqgBcKb1I" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="en_l_cb9s"/><path class="yfzwgxx6u"/></mask><g mask="url(#SVGqgBcKb1I)"><path class="n0o7ixb_w"/><path class="zict2q9lv"/></g></g>`,
		"fallback": "kineticons:closed-caption-filled",
	});
}

export default Component;
