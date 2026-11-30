import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/q/qq4hvwbjj.css';
import '../../css/i/ifklzpgnv.css';
import '../../css/m/mb287_5md.css';
import '../../css/j/jjmdwv_7w.css';
import '../../css/l/ldxs-ebdf.css';
import '../../css/h/h60u1o8pt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="qq4hvwbjj"/><path class="ifklzpgnv"/><path class="mb287_5md"/><path class="jjmdwv_7w"/><path class="ldxs-ebdf"/><path class="h60u1o8pt"/></g>`,
		"fallback": "kineticons:list",
	});
}

export default Component;
