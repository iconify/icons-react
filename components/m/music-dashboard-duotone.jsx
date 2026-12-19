import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/g/gfx5g96tn.css';
import '../../css/z/z0klyebki.css';
import '../../css/n/nipyd_was.css';
import '../../css/u/ub1f--b6c.css';
import '../../css/j/jg3_o1b4j.css';
import '../../css/u/uy0g2_llv.css';
import '../../css/b/bq1_26p4o.css';
import '../../css/i/iu2khszso.css';
import '../../css/r/rq1sh-b9n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="gfx5g96tn"/><path class="z0klyebki"/><path class="nipyd_was"/></g><path class="ub1f--b6c"/><path class="jg3_o1b4j"/><path class="uy0g2_llv"/><path class="bq1_26p4o"/><path class="iu2khszso"/><path class="rq1sh-b9n"/></g>`,
		"fallback": "fmicon:music-dashboard-duotone",
	});
}

export default Component;
