import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/z/zokbcebgd.css';
import '../../css/l/l0v-b4kbr.css';
import '../../css/z/z-exbpbri.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGhrczCbQO" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="zokbcebgd"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="l0v-b4kbr"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="z-exbpbri"/></g></mask><rect mask="url(#SVGhrczCbQO)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:spell-check-2-filled",
	});
}

export default Component;
