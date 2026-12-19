import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/r/rsn-0ac0q.css';
import '../../css/m/m51ycdc6g.css';
import '../../css/t/tti_7sb_j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="rsn-0ac0q"/><path class="m51ycdc6g"/><path class="tti_7sb_j"/></g>`,
		"fallback": "fmicon:sidebar-bottom-twotone",
	});
}

export default Component;
