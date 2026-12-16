import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/g/gpo_wmbmw.css';
import '../../css/j/j0752d_cv.css';
import '../../css/d/d2d7eib7a.css';
import '../../css/u/u_6k28bys.css';
import '../../css/g/gt2wkqv_d.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="gpo_wmbmw wm-shadow"/><path class="j0752d_cv wm-shadow"/><path class="d2d7eib7a"/><path class="u_6k28bys"/><path class="gt2wkqv_d"/></g>`,
		"fallback": "withicons-brutal:ham",
	});
}

export default Component;
