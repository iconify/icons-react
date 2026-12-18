import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/w/w693t0bff.css';
import '../../css/p/p42kkwbrb.css';
import '../../css/t/ta-wq5b-g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="w693t0bff"/><line x1="3" x2="21" y1="10" y2="10"/><line x1="8" x2="8" y1="3" y2="7"/><line x1="16" x2="16" y1="3" y2="7"/><path class="p42kkwbrb"/><path class="ta-wq5b-g"/></g>`,
		"fallback": "nodo:calendar-repeat",
	});
}

export default Component;
