import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/j/jn-9qogvd.css';
import '../../css/y/yz2nipsjs.css';
import '../../css/d/dol4w41hc.css';
import '../../css/n/nntu2bchs.css';
import '../../css/o/oe_gmlbzj.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGZHjqZdmK" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="jn-9qogvd"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="yz2nipsjs"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="dol4w41hc"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="nntu2bchs"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="oe_gmlbzj"/></g></mask><rect mask="url(#SVGZHjqZdmK)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:tornado-filled",
	});
}

export default Component;
