import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/o/o7j8-pbjx.css';
import '../../css/a/a06pi8bod.css';
import '../../css/n/nrfb0_haf.css';
import '../../css/d/dxi4b4bjr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="o7j8-pbjx"/><path class="a06pi8bod"/></g><path class="nrfb0_haf"/><path class="dxi4b4bjr"/></g>`,
		"fallback": "fmicon:image-duotone",
	});
}

export default Component;
