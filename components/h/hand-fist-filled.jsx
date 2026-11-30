import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/q/qm_r6kbre.css';
import '../../css/g/gtsudurlh.css';
import '../../css/f/fi89fibvj.css';
import '../../css/j/jg5-otbxi.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVG29mqLdEU" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="qm_r6kbre"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="gtsudurlh"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="fi89fibvj"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="jg5-otbxi"/></g></mask><rect mask="url(#SVG29mqLdEU)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:hand-fist-filled",
	});
}

export default Component;
