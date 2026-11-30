import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/c/ch9sfccrc.css';
import '../../css/g/ghnj-ebsk.css';
import '../../css/b/bxxkd5ujx.css';
import '../../css/u/u8-7xkb1q.css';
import '../../css/a/aewp4ws4z.css';
import '../../css/d/dw617o57z.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGJMicDckU" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="ch9sfccrc"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="ghnj-ebsk"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="bxxkd5ujx"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="u8-7xkb1q"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="aewp4ws4z"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="dw617o57z"/></g></mask><rect mask="url(#SVGJMicDckU)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:earth-lock-filled",
	});
}

export default Component;
