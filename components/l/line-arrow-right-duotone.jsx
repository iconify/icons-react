import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/y/yfpcdpbak.css';
import '../../css/c/cf6apv-ro.css';
import '../../css/h/hq1kc675e.css';
import '../../css/a/ankqpxbjw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="yfpcdpbak"/><path class="cf6apv-ro"/></g><path class="hq1kc675e"/><path class="ankqpxbjw"/></g>`,
		"fallback": "fmicon:line-arrow-right-duotone",
	});
}

export default Component;
