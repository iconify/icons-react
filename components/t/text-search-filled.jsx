import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/t/t_l-p1bke.css';
import '../../css/k/k_vfb7aeb.css';
import '../../css/n/njonsjbwu.css';
import '../../css/p/pxmgdsbrx.css';
import '../../css/c/ca01lm7tt.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGLVwjxcLr" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="t_l-p1bke"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="k_vfb7aeb"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="njonsjbwu"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="pxmgdsbrx"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="ca01lm7tt"/></g></mask><rect mask="url(#SVGLVwjxcLr)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:text-search-filled",
	});
}

export default Component;
