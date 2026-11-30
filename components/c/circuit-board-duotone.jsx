import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/i/irrffbcbq.css';
import '../../css/q/qv9zyob3j.css';
import '../../css/s/sqfdws_dg.css';
import '../../css/g/g7a-xgufn.css';
import '../../css/v/v9z5c3hpj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="irrffbcbq"/><path class="irrffbcbq"/><path class="qv9zyob3j"/><path class="sqfdws_dg"/><path class="g7a-xgufn"/><path class="v9z5c3hpj"/></g>`,
		"fallback": "kineticons:circuit-board-duotone",
	});
}

export default Component;
