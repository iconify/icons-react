import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/y/yl8l3mumv.css';
import '../../css/y/yukgyyblv.css';
import '../../css/z/zwpmbxwgr.css';
import '../../css/n/nyxpfpcwd.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/n/nspg68tbq.css';
import '../../css/t/t1zhfnb_q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="yl8l3mumv"/><path class="yukgyyblv"/><path class="zwpmbxwgr"/><path class="nyxpfpcwd"/><g class="n52mgrb1s"><path class="nspg68tbq"/><path class="t1zhfnb_q"/></g></g>`,
		"fallback": "fmicon:card-send-twotone",
	});
}

export default Component;
