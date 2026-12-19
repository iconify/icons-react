import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/h/hvz3slthe.css';
import '../../css/o/o6875ubne.css';
import '../../css/q/q--t1ib0v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="hvz3slthe"/><path class="o6875ubne"/></g><path class="q--t1ib0v"/></g>`,
		"fallback": "fmicon:drop-duotone",
	});
}

export default Component;
