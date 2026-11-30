import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/i/iotvv5u4i.css';
import '../../css/h/hj58pf7or.css';
import '../../css/b/b9tm66b8x.css';
import '../../css/j/j0aancbcc.css';
import '../../css/n/ntr6nk9rl.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVG2mQSedsb" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="iotvv5u4i"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="hj58pf7or"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="b9tm66b8x"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="j0aancbcc"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="ntr6nk9rl"/></g></mask><rect mask="url(#SVG2mQSedsb)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:wifi-lock-filled",
	});
}

export default Component;
