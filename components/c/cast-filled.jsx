import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/b/bqo53t6to.css';
import '../../css/k/kgtwcwb1e.css';
import '../../css/u/u8xv-lbay.css';
import '../../css/j/j-fxe5y4f.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVG1UABme5W" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="bqo53t6to"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="kgtwcwb1e"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="u8xv-lbay"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="j-fxe5y4f"/></g></mask><rect mask="url(#SVG1UABme5W)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:cast-filled",
	});
}

export default Component;
