import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/r/rafjvdxaw.css';
import '../../css/b/b9nktyb0u.css';
import '../../css/c/c_yq9tbul.css';
import '../../css/x/xis68psnw.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGVDoxWkEg" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="rafjvdxaw"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="b9nktyb0u"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="c_yq9tbul"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="xis68psnw"/></g></mask><rect mask="url(#SVGVDoxWkEg)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:forest-filled",
	});
}

export default Component;
