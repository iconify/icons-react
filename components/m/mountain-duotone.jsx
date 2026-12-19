import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/a/a2we3ztkf.css';
import '../../css/c/c82pkg_8m.css';
import '../../css/g/gtwy6ybqf.css';
import '../../css/q/qep2kg7fp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="a2we3ztkf"/><path class="c82pkg_8m"/></g><path class="gtwy6ybqf"/><path class="qep2kg7fp"/></g>`,
		"fallback": "fmicon:mountain-duotone",
	});
}

export default Component;
