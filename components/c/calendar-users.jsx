import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/w/wiq2o5b9k.css';
import '../../css/y/y_suuz0xi.css';
import '../../css/q/qtzf8tb7q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="wiq2o5b9k"/><line x1="3" x2="21" y1="10" y2="10"/><line x1="8" x2="8" y1="3" y2="7"/><line x1="16" x2="16" y1="3" y2="7"/><circle class="y_suuz0xi"/><path class="qtzf8tb7q"/></g>`,
		"fallback": "nodo:calendar-users",
	});
}

export default Component;
