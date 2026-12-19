import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/u/u7u3kdoco.css';
import '../../css/i/i7wtk8bir.css';
import '../../css/c/c5y7y5btm.css';
import '../../css/y/y6u8g1b1w.css';
import '../../css/a/ag1u05boa.css';
import '../../css/t/tas0i-brk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="u7u3kdoco"/><path class="i7wtk8bir"/><path class="c5y7y5btm"/></g><path class="y6u8g1b1w"/><path class="ag1u05boa"/><path class="tas0i-brk"/></g>`,
		"fallback": "fmicon:volume-cross-duotone",
	});
}

export default Component;
