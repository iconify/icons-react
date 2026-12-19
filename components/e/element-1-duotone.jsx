import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/f/fh4lmqtdw.css';
import '../../css/q/qtqmdyb1i.css';
import '../../css/p/pgw4pue5u.css';
import '../../css/c/csu25ibol.css';
import '../../css/c/crx4eabkj.css';
import '../../css/v/vqol6tbxl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="fh4lmqtdw"/><path class="qtqmdyb1i"/><path class="pgw4pue5u"/></g><path class="csu25ibol"/><path class="crx4eabkj"/><path class="vqol6tbxl"/></g>`,
		"fallback": "fmicon:element-1-duotone",
	});
}

export default Component;
