import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/u/uvi4yx_tk.css';
import '../../css/l/l_v3mer7v.css';
import '../../css/p/pt9zmub-j.css';
import '../../css/r/rmj_2isdp.css';
import '../../css/k/k33g-6rkq.css';
import '../../css/y/yexjaeb9c.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGwFkmJc4q" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="uvi4yx_tk"/><path class="l_v3mer7v"/></mask><g mask="url(#SVGwFkmJc4q)"><path class="pt9zmub-j"/><path class="rmj_2isdp"/></g><path class="k33g-6rkq"/><path class="yexjaeb9c"/></g>`,
		"fallback": "kineticons:pocket-knife-filled",
	});
}

export default Component;
