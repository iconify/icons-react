import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/w/wfmf68bpo.css';
import '../../css/q/q_8ow_gll.css';
import '../../css/d/d0a8xdu7h.css';
import '../../css/k/kj4m1pobx.css';
import '../../css/q/qqxxjjbyq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="wfmf68bpo"/><path class="q_8ow_gll"/><path class="d0a8xdu7h"/><path class="kj4m1pobx"/><path class="qqxxjjbyq"/></g>`,
		"fallback": "matita:bell-plus",
	});
}

export default Component;
