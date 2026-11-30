import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/s/s2q32-m5e.css';
import '../../css/q/q9c77qbrl.css';
import '../../css/h/hwcs2oboj.css';
import '../../css/q/ql9w4rbqj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGApnwAeFg" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="s2q32-m5e"/></mask><g mask="url(#SVGApnwAeFg)"><path class="q9c77qbrl"/></g><path class="hwcs2oboj"/><path class="ql9w4rbqj"/></g>`,
		"fallback": "kineticons:clock-check-filled",
	});
}

export default Component;
