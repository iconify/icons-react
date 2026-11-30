import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/e/eee72vxgu.css';
import '../../css/f/fif-kxfen.css';
import '../../css/q/qtmv4zpki.css';
import '../../css/b/b8c75mb4i.css';
import '../../css/v/vbp9e9bha.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGLtpYnD9I" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="eee72vxgu"/><path class="fif-kxfen"/><path class="qtmv4zpki"/></mask><g mask="url(#SVGLtpYnD9I)"><path class="b8c75mb4i"/></g><path class="vbp9e9bha"/></g>`,
		"fallback": "kineticons:house-plus-filled",
	});
}

export default Component;
