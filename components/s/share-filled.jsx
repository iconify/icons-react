import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/z/zpzcqdqhp.css';
import '../../css/h/h0olanbwb.css';
import '../../css/v/vy2fgy-hu.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGQe9lCjcB" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="zpzcqdqhp"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="h0olanbwb"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="vy2fgy-hu"/></g></mask><rect mask="url(#SVGQe9lCjcB)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:share-filled",
	});
}

export default Component;
