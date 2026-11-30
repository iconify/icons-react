import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/z/zqasetbig.css';
import '../../css/a/axpbcy2ip.css';
import '../../css/v/vajax-0mf.css';
import '../../css/e/e7hvcz_yb.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGYAeYTcBn" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="zqasetbig"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="axpbcy2ip"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="vajax-0mf"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="e7hvcz_yb"/></g></mask><rect mask="url(#SVGYAeYTcBn)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:chart-column-decreasing-filled",
	});
}

export default Component;
