import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/r/rsn-0ac0q.css';
import '../../css/w/w4iqcm5-w.css';
import '../../css/m/m15bu_jjj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="rsn-0ac0q"/><path class="w4iqcm5-w"/><path class="m15bu_jjj"/></g>`,
		"fallback": "fmicon:sidebar-left-twotone",
	});
}

export default Component;
