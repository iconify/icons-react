import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/b/bpl0xmbhf.css';
import '../../css/a/agx56bc7q.css';
import '../../css/w/wj-sklbxy.css';
import '../../css/i/ijrtv7bgq.css';
import '../../css/a/apiw5qbyf.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVG5i1es5jJ" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="bpl0xmbhf"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="agx56bc7q"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="wj-sklbxy"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="ijrtv7bgq"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="apiw5qbyf"/></g></mask><rect mask="url(#SVG5i1es5jJ)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:database-minus-filled",
	});
}

export default Component;
