import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/q/qeho_ysdu.css';
import '../../css/g/ga5v130yy.css';
import '../../css/l/lkc54kbyr.css';
import '../../css/r/robtnephq.css';
import '../../css/r/rwo-1mbut.css';
import '../../css/r/rsrhfac5n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="qeho_ysdu"/><path class="ga5v130yy"/><path class="lkc54kbyr"/><path class="robtnephq"/><path class="rwo-1mbut"/><path class="rsrhfac5n"/></g>`,
		"fallback": "fmicon:card-slash-twotone",
	});
}

export default Component;
