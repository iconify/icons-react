import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/e/eryatkb2b.css';
import '../../css/f/f2m4wubik.css';
import '../../css/o/ojbs-udmz.css';
import '../../css/i/indcq4bip.css';
import '../../css/c/cw-05lbup.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="eryatkb2b"/><path class="f2m4wubik"/><path class="ojbs-udmz"/><path class="indcq4bip"/><path class="cw-05lbup"/></g>`,
		"fallback": "kineticons:list-checks",
	});
}

export default Component;
