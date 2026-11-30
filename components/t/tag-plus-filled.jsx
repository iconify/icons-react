import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/y/ygx7o_pyy.css';
import '../../css/z/zgortn_yb.css';
import '../../css/o/onxctsb8c.css';
import '../../css/x/xc65j5c7r.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGgvovObgL" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="ygx7o_pyy"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="zgortn_yb"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="onxctsb8c"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="xc65j5c7r"/></g></mask><rect mask="url(#SVGgvovObgL)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:tag-plus-filled",
	});
}

export default Component;
