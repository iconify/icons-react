import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/l/lb_5ccc9w.css';
import '../../css/j/jp6xyabyy.css';
import '../../css/k/kvgi0hb9d.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="lb_5ccc9w"/><path class="jp6xyabyy"/><path class="kvgi0hb9d"/></g>`,
		"fallback": "nodo:user-tie",
	});
}

export default Component;
