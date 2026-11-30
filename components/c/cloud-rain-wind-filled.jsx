import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/i/iuj1pvbya.css';
import '../../css/b/bm9_6ac0q.css';
import '../../css/q/qohc3ybfg.css';
import '../../css/o/oi7bpfbgn.css';
import '../../css/b/bcq2mt3-h.css';
import '../../css/a/a523h9bda.css';
import '../../css/c/c5khominx.css';
import '../../css/o/owq_nh8-i.css';
import '../../css/f/f213l48bx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGBKBNrc5K" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="iuj1pvbya"/><path class="bm9_6ac0q"/><path class="qohc3ybfg"/></mask><mask id="SVGSvIAKdPm" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="oi7bpfbgn"/></mask><g mask="url(#SVGBKBNrc5K)"><path class="bcq2mt3-h"/></g><path class="a523h9bda"/><g mask="url(#SVGSvIAKdPm)"><path class="c5khominx"/></g><g mask="url(#SVGSvIAKdPm)"><path class="owq_nh8-i"/></g><g mask="url(#SVGSvIAKdPm)"><path class="f213l48bx"/></g></g>`,
		"fallback": "kineticons:cloud-rain-wind-filled",
	});
}

export default Component;
