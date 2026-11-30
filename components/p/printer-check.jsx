import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/v/v8ygtebvl.css';
import '../../css/q/ql9w4rbqj.css';
import '../../css/t/t9-sbi01c.css';
import '../../css/n/ny1ap76hj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="v8ygtebvl"/><path class="ql9w4rbqj"/><path class="t9-sbi01c"/><path class="ny1ap76hj"/></g>`,
		"fallback": "kineticons:printer-check",
	});
}

export default Component;
