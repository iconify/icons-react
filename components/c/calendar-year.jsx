import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/p/pxb3hvbsw.css';
import '../../css/d/du6g_lbnd.css';
import '../../css/a/aw3z3pbzh.css';
import '../../css/u/un4vf3her.css';
import '../../css/h/hos9evdnn.css';
import '../../css/v/vmzkp_btc.css';
import '../../css/j/jic9t_5yg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="pxb3hvbsw"/><line x1="3" x2="21" y1="10" y2="10"/><line x1="8" x2="8" y1="3" y2="7"/><line x1="16" x2="16" y1="3" y2="7"/><circle class="du6g_lbnd"/><circle class="aw3z3pbzh"/><circle class="un4vf3her"/><circle class="hos9evdnn"/><circle class="vmzkp_btc"/><circle class="jic9t_5yg"/></g>`,
		"fallback": "nodo:calendar-year",
	});
}

export default Component;
