import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/o/odkul5bag.css';
import '../../css/v/v56-qcb_o.css';
import '../../css/v/v-kv-upkj.css';
import '../../css/k/kbtakib7b.css';
import '../../css/n/nnmwu5b4y.css';
import '../../css/x/xgzowsb-t.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="odkul5bag"/><path class="v56-qcb_o"/><path class="v-kv-upkj"/><path class="kbtakib7b"/><path class="nnmwu5b4y"/><path class="xgzowsb-t"/></g>`,
		"fallback": "fmicon:card-remove-outline",
	});
}

export default Component;
