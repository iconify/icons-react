import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/b/blm5cxb4w.css';
import '../../css/r/rzadl7b4n.css';
import '../../css/f/fyjkd1bmq.css';
import '../../css/y/yzm5hmbme.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGOdQAycDS" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="blm5cxb4w"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="rzadl7b4n"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="fyjkd1bmq"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="yzm5hmbme"/></g></mask><rect mask="url(#SVGOdQAycDS)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:repeat-loop-filled",
	});
}

export default Component;
