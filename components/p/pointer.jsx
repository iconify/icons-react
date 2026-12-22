import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/t/t801ktbdw.css';
import '../../css/w/w5ymqbc-p.css';
import '../../css/u/u7sch5bhh.css';
import '../../css/z/zjn_qxzmw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="t801ktbdw"/><path class="w5ymqbc-p"/><path class="u7sch5bhh"/><path class="zjn_qxzmw"/></g>`,
		"fallback": "matita:pointer",
	});
}

export default Component;
