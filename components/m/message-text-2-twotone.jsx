import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/v/vx2-p1bjy.css';
import '../../css/u/u_03nw8pv.css';
import '../../css/v/v61zlhkpo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="vx2-p1bjy"/><path class="u_03nw8pv"/><path class="v61zlhkpo"/></g>`,
		"fallback": "fmicon:message-text-2-twotone",
	});
}

export default Component;
