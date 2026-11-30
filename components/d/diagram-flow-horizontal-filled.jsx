import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/j/jpa79kean.css';
import '../../css/g/gmjz-mbjh.css';
import '../../css/r/rsqk80boi.css';
import '../../css/g/gzbhqccmp.css';
import '../../css/e/eikajebrj.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVG3jqcKcaD" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="jpa79kean"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="gmjz-mbjh"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="rsqk80boi"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="gzbhqccmp"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="eikajebrj"/></g></mask><rect mask="url(#SVG3jqcKcaD)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:diagram-flow-horizontal-filled",
	});
}

export default Component;
