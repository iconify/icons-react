import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/l/ljowolbma.css';
import '../../css/y/ywtht_b_u.css';
import '../../css/z/zb-e3vbmr.css';
import '../../css/o/o9f4k62_x.css';
import '../../css/s/s4io2fpql.css';
import '../../css/k/kdd0ltbfg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="ljowolbma"/><path class="ywtht_b_u"/><path class="zb-e3vbmr"/><path class="o9f4k62_x"/><path class="s4io2fpql"/><path class="kdd0ltbfg"/></g>`,
		"fallback": "kineticons:rotate-cw-square-duotone",
	});
}

export default Component;
