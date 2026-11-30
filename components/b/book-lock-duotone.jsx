import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/c/cx_zkuo6b.css';
import '../../css/n/n476og1pi.css';
import '../../css/y/ywyq3_fct.css';
import '../../css/f/foyo36boe.css';
import '../../css/r/rnowmjbsd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="cx_zkuo6b"/><path class="n476og1pi"/><path class="ywyq3_fct"/><path class="foyo36boe"/><path class="rnowmjbsd"/><path class="n476og1pi"/></g>`,
		"fallback": "kineticons:book-lock-duotone",
	});
}

export default Component;
