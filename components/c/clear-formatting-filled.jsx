import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/i/ipzr_ub5a.css';
import '../../css/b/b10rfubuk.css';
import '../../css/f/fdujfyq_u.css';
import '../../css/f/fmv013bbw.css';
import '../../css/b/b62y8tozp.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGDMt8dbYk" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="ipzr_ub5a"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="b10rfubuk"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="fdujfyq_u"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="fmv013bbw"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="b62y8tozp"/></g></mask><rect mask="url(#SVGDMt8dbYk)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:clear-formatting-filled",
	});
}

export default Component;
