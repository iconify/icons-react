import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/q/qq4hvwbjj.css';
import '../../css/i/ifklzpgnv.css';
import '../../css/m/mb287_5md.css';
import '../../css/j/jjmdwv_7w.css';
import '../../css/l/ldxs-ebdf.css';
import '../../css/h/h60u1o8pt.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGxHCiAbMX" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="qq4hvwbjj"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="ifklzpgnv"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="mb287_5md"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="jjmdwv_7w"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="ldxs-ebdf"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="h60u1o8pt"/></g></mask><rect mask="url(#SVGxHCiAbMX)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:list-filled",
	});
}

export default Component;
