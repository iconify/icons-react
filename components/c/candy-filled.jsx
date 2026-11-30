import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/u/u1ks0xbqy.css';
import '../../css/q/q35swfr3n.css';
import '../../css/a/aglb33b_h.css';
import '../../css/f/fb5pawbge.css';
import '../../css/o/o4g1s_bqx.css';
import '../../css/t/tolidqj4u.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGmKNO5d5t" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="u1ks0xbqy"/><path class="q35swfr3n"/></mask><g mask="url(#SVGmKNO5d5t)"><path class="aglb33b_h"/><path class="fb5pawbge"/></g><path class="o4g1s_bqx"/><path class="tolidqj4u"/></g>`,
		"fallback": "kineticons:candy-filled",
	});
}

export default Component;
