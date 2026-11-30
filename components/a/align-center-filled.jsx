import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/t/t_l-p1bke.css';
import '../../css/e/e52pkqdpb.css';
import '../../css/b/bbj_fcggl.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVG331qCe0j" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="t_l-p1bke"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="e52pkqdpb"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="bbj_fcggl"/></g></mask><rect mask="url(#SVG331qCe0j)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:align-center-filled",
	});
}

export default Component;
