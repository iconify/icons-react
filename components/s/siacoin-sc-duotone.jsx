import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/f/f6i1lvy2b.css';
import '../../css/u/uygnymbty.css';
import '../../css/e/eg6_9zb4h.css';
import '../../css/u/u_6gvmbhf.css';
import '../../css/h/hes4sq7ql.css';
import '../../css/r/rki3yrboo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="f6i1lvy2b"/><path class="uygnymbty"/><path class="eg6_9zb4h"/></g><path class="u_6gvmbhf"/><path class="hes4sq7ql"/><path class="rki3yrboo"/></g>`,
		"fallback": "fmicon:siacoin-sc-duotone",
	});
}

export default Component;
