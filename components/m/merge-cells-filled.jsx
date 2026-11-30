import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/p/pepajub9d.css';
import '../../css/z/zqitjmddi.css';
import '../../css/f/fivqup23l.css';
import '../../css/q/q2x1e72xa.css';
import '../../css/m/m0w9ellyr.css';
import '../../css/i/irrffbcbq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGgtOq6p4h" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="pepajub9d"/><path class="zqitjmddi"/><path class="fivqup23l"/><path class="q2x1e72xa"/></mask><g mask="url(#SVGgtOq6p4h)"><path class="m0w9ellyr"/><path class="irrffbcbq"/></g></g>`,
		"fallback": "kineticons:merge-cells-filled",
	});
}

export default Component;
