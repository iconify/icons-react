import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/n/nb_catcjy.css';
import '../../css/l/l72z6ob4q.css';
import '../../css/x/xavbjfy9t.css';
import '../../css/y/yyswytbkd.css';
import '../../css/g/g41fpu6mn.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGvxM9hezI" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="nb_catcjy"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="l72z6ob4q"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="xavbjfy9t"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="yyswytbkd"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="g41fpu6mn"/></g></mask><rect mask="url(#SVGvxM9hezI)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:rotate-ccw-key-filled",
	});
}

export default Component;
