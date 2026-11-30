import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/v/v8xli5b-s.css';
import '../../css/z/zl3pfjbxr.css';
import '../../css/a/a6lkoxiuk.css';
import '../../css/f/fmk9fwvwr.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGwTFGcdNe" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="v8xli5b-s"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="zl3pfjbxr"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="a6lkoxiuk"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="fmk9fwvwr"/></g></mask><rect mask="url(#SVGwTFGcdNe)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:broccoli-filled",
	});
}

export default Component;
