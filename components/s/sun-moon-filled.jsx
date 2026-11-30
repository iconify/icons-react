import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/y/yai3128vw.css';
import '../../css/q/qm8ddn6jk.css';
import '../../css/x/xhoh5ub6f.css';
import '../../css/l/ls_a-tx5j.css';
import '../../css/j/j_p63l5jc.css';
import '../../css/w/w1wsb1_gf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="yai3128vw"/><path class="qm8ddn6jk"/><path class="xhoh5ub6f"/><path class="ls_a-tx5j"/><path class="j_p63l5jc"/><path class="w1wsb1_gf"/></g>`,
		"fallback": "kineticons:sun-moon-filled",
	});
}

export default Component;
