import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/w/w35lrrb8l.css';
import '../../css/m/mj3y5vv8z.css';
import '../../css/j/j15v8up9s.css';
import '../../css/x/x-21zwayg.css';
import '../../css/i/ick8o1b-y.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="w35lrrb8l"/><path class="mj3y5vv8z"/><path class="j15v8up9s"/><path class="x-21zwayg"/><path class="ick8o1b-y"/></g>`,
		"fallback": "fmicon:signpost",
	});
}

export default Component;
