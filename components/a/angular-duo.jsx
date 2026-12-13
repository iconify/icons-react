import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/npb608xnl.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/t/tgrljobak.css';
import '../../css/b/b3dx90p6n.css';
import '../../css/o/ot2vlsbyl.css';
import '../../css/a/aiib4jn6h.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="npb608xnl secondary"/><g class="dt0cm9dhy primary"><path class="tgrljobak"/><path class="b3dx90p6n"/><path class="ot2vlsbyl"/><path class="aiib4jn6h"/></g>`,
		"fallback": "iconaut:angular-duo",
	});
}

export default Component;
