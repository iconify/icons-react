import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/x/xucbqc1sy.css';
import '../../css/f/f2j4vdbep.css';
import '../../css/h/h4ur6gb8c.css';
import '../../css/p/p0rrbmbkl.css';
import '../../css/s/sekj3oble.css';
import '../../css/c/cxjf4bc6z.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="xucbqc1sy"/><path class="f2j4vdbep"/><path class="h4ur6gb8c"/><path class="p0rrbmbkl"/><path class="sekj3oble"/><path class="cxjf4bc6z"/><path class="xucbqc1sy"/></g>`,
		"fallback": "kineticons:scan-eye-duotone",
	});
}

export default Component;
