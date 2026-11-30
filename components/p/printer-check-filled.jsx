import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/v/v8ygtebvl.css';
import '../../css/q/ql9w4rbqj.css';
import '../../css/t/t9-sbi01c.css';
import '../../css/n/ny1ap76hj.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGjVa03bYb" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="v8ygtebvl"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="ql9w4rbqj"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="t9-sbi01c"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="ny1ap76hj"/></g></mask><rect mask="url(#SVGjVa03bYb)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:printer-check-filled",
	});
}

export default Component;
