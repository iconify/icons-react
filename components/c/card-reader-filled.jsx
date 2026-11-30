import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/i/im4v54b_z.css';
import '../../css/a/avfavqb_d.css';
import '../../css/n/n5yab0b8f.css';
import '../../css/k/kste-rbxx.css';
import '../../css/a/amylg02cv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGoENRde7w" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="im4v54b_z"/><path class="avfavqb_d"/></mask><g mask="url(#SVGoENRde7w)"><path class="n5yab0b8f"/><path class="kste-rbxx"/></g><path class="amylg02cv"/></g>`,
		"fallback": "kineticons:card-reader-filled",
	});
}

export default Component;
