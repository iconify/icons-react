import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/b/bh4i9zb7a.css';
import '../../css/t/t_9he3b8t.css';
import '../../css/u/u8sr0jbwl.css';
import '../../css/s/s13ysjbyf.css';
import '../../css/j/jnotjrbwj.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVG3phKcdKg" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="bh4i9zb7a"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="t_9he3b8t"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="u8sr0jbwl"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="s13ysjbyf"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="jnotjrbwj"/></g></mask><rect mask="url(#SVG3phKcdKg)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:summary-filled",
	});
}

export default Component;
