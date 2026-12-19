import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/p/p3md68bam.css';
import '../../css/y/yukgyyblv.css';
import '../../css/z/zwpmbxwgr.css';
import '../../css/g/gm5-ut3eb.css';
import '../../css/f/fj-6xh4wb.css';
import '../../css/j/j6w_x_btj.css';
import '../../css/m/m2cgbib0r.css';
import '../../css/x/x9nq1rkup.css';
import '../../css/o/ocopr6boq.css';
import '../../css/r/r3_u4xbzq.css';
import '../../css/d/d-ws_94so.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="p3md68bam"/><path class="yukgyyblv"/><path class="zwpmbxwgr"/><path class="gm5-ut3eb"/><g class="fj-6xh4wb"><path class="j6w_x_btj"/><path class="m2cgbib0r"/><path class="x9nq1rkup"/><path class="ocopr6boq"/><path class="r3_u4xbzq"/><path class="d-ws_94so"/></g></g>`,
		"fallback": "fmicon:bitcoin-card-twotone",
	});
}

export default Component;
