import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/p/pno95hhyp.css';
import '../../css/q/q2x1e72xa.css';
import '../../css/f/fb_pykb9f.css';
import '../../css/g/gk39ogbvv.css';
import '../../css/l/lte--dbss.css';
import '../../css/z/zvudfrrkw.css';
import '../../css/g/g96f28t2v.css';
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
		"content": `<g class="dt0cm9dhy"><mask id="SVGmnMwJb9w" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="pno95hhyp"/><path class="q2x1e72xa"/><path class="fb_pykb9f"/><path class="gk39ogbvv"/><path class="lte--dbss"/><path class="zvudfrrkw"/><path class="g96f28t2v"/></mask><g mask="url(#SVGmnMwJb9w)"><path class="m0w9ellyr"/><path class="irrffbcbq"/></g></g>`,
		"fallback": "kineticons:calendar-range-filled",
	});
}

export default Component;
