import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/a/amazjdfhw.css';
import '../../css/j/jt5x1n12w.css';
import '../../css/x/xzs7s1bdu.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGiel9tdUr" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="amazjdfhw"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="jt5x1n12w"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="xzs7s1bdu"/></g></mask><rect mask="url(#SVGiel9tdUr)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:strikethrough-filled",
	});
}

export default Component;
