import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/i/ixztb4buo.css';
import '../../css/b/bi0rzibyx.css';
import '../../css/i/ieh1o0bgc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="ixztb4buo"/><circle class="bi0rzibyx"/><line x1="3" x2="7.75" y1="3" y2="7.75"/><path class="ieh1o0bgc"/></g>`,
		"fallback": "nodo:cash-in",
	});
}

export default Component;
