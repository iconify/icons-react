import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/n/nvn6rlbyt.css';
import '../../css/u/uocukmozw.css';
import '../../css/p/ptg6_h1ya.css';
import '../../css/j/jlc6mib8f.css';
import '../../css/f/fztdnx8bw.css';
import '../../css/z/zxz_i0bau.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGm7oyxbOb" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="nvn6rlbyt"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="uocukmozw"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="ptg6_h1ya"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="jlc6mib8f"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="fztdnx8bw"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="zxz_i0bau"/></g></mask><rect mask="url(#SVGm7oyxbOb)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:grip-horizontal-filled",
	});
}

export default Component;
