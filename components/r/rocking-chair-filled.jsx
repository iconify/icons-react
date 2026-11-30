import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/g/gqlfidw8u.css';
import '../../css/h/htjr5fxeu.css';
import '../../css/s/s6sfi_bju.css';
import '../../css/c/c1bl7sb4b.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGsMlldcRL" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="gqlfidw8u"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="htjr5fxeu"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="s6sfi_bju"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="c1bl7sb4b"/></g></mask><rect mask="url(#SVGsMlldcRL)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:rocking-chair-filled",
	});
}

export default Component;
