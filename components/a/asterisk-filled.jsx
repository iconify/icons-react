import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/w/wew0vnk_n.css';
import '../../css/i/i36n_dbln.css';
import '../../css/h/hwky8kb9f.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGYuOLOdMk" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="wew0vnk_n"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="i36n_dbln"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="hwky8kb9f"/></g></mask><rect mask="url(#SVGYuOLOdMk)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:asterisk-filled",
	});
}

export default Component;
