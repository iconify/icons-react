import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/o/o9r8htrgf.css';
import '../../css/d/d7lqf9bkl.css';
import '../../css/n/nolwlh6pv.css';
import '../../css/u/uoo69gwqy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="o9r8htrgf"/><path class="d7lqf9bkl"/></g><path class="nolwlh6pv"/><path class="uoo69gwqy"/></g>`,
		"fallback": "fmicon:bookmark-2-duotone",
	});
}

export default Component;
