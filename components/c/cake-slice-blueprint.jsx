import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/s9nmekbvz.css';
import '../../css/o/oj9xb2nje.css';
import '../../css/z/z16_4ph8g.css';
import '../../css/w/wr92o1bsm.css';
import '../../css/g/g1uc8bc7e.css';
import '../../css/w/w85riewhk.css';
import '../../css/s/s5i1kub1m.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="s9nmekbvz"><path class="oj9xb2nje wm-deco"/><path class="wm-deco z16_4ph8g"/><path class="wm-deco wr92o1bsm"/><path class="g1uc8bc7e wm-k"/><path class="w85riewhk wm-a"/><path class="s5i1kub1m wm-k"/></g>`,
		"fallback": "withicons:cake-slice-blueprint",
	});
}

export default Component;
