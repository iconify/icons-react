import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/z/z1_2f3d9v.css';
import '../../css/y/y8ozujb9x.css';
import '../../css/j/jeo255b8v.css';
import '../../css/e/er5zrh0nz.css';
import '../../css/v/vyrdb_1li.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGHs0AjYFi" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="z1_2f3d9v"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="y8ozujb9x"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="jeo255b8v"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="er5zrh0nz"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="vyrdb_1li"/></g></mask><rect mask="url(#SVGHs0AjYFi)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:scissors-filled",
	});
}

export default Component;
