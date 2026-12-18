import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/j/j-cafvbnh.css';
import '../../css/h/hwt6gzbuh.css';
import '../../css/x/xtjkkgygd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="j-cafvbnh"/><line x1="6.5" x2="8.5" y1="7" y2="7"/><line x1="11.5" x2="13.5" y1="7" y2="7"/><line x1="6.5" x2="8.5" y1="11" y2="11"/><line x1="11.5" x2="13.5" y1="11" y2="11"/><path class="hwt6gzbuh"/><path class="xtjkkgygd"/></g>`,
		"fallback": "nodo:recovery-code",
	});
}

export default Component;
