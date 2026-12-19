import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/i/i0yl7_bmm.css';
import '../../css/d/dkjkxe2as.css';
import '../../css/r/r9puswbwm.css';
import '../../css/d/dfle6ebmx.css';
import '../../css/v/vogwd-5up.css';
import '../../css/l/l5glrkbeq.css';
import '../../css/z/zli3qqunn.css';
import '../../css/f/fschdvbll.css';
import '../../css/s/swj8x0beq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="i0yl7_bmm"/><path class="dkjkxe2as"/><path class="r9puswbwm"/></g><path class="dfle6ebmx"/><path class="vogwd-5up"/><path class="l5glrkbeq"/><path class="zli3qqunn"/><path class="fschdvbll"/><path class="swj8x0beq"/></g>`,
		"fallback": "fmicon:card-edit-duotone",
	});
}

export default Component;
