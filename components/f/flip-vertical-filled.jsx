import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/t/tn_pz600r.css';
import '../../css/z/ztp2y71qy.css';
import '../../css/h/hf617yxtt.css';
import '../../css/h/hj3tvme5p.css';
import '../../css/z/zypd6obgf.css';
import '../../css/c/cl4g72wih.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGqx6iseaA" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="tn_pz600r"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="ztp2y71qy"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="hf617yxtt"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="hj3tvme5p"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="zypd6obgf"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="cl4g72wih"/></g></mask><rect mask="url(#SVGqx6iseaA)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:flip-vertical-filled",
	});
}

export default Component;
