import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/p/pit-peb6o.css';
import '../../css/m/m1k5l0bzc.css';
import '../../css/o/o1o_wxbzl.css';
import '../../css/g/gqga7rb_c.css';
import '../../css/e/er92n9b0h.css';
import '../../css/i/i3uubomro.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="pit-peb6o"/><path class="m1k5l0bzc"/><path class="o1o_wxbzl"/><path class="gqga7rb_c"/><path class="er92n9b0h"/><path class="i3uubomro"/></g>`,
		"fallback": "fmicon:calendar-remove-bulk",
	});
}

export default Component;
