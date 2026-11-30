import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/g/g988ahb1f.css';
import '../../css/k/khq8thb0s.css';
import '../../css/b/btx_tmvqx.css';
import '../../css/f/fjw6n355n.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGi4nPxcQw" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="g988ahb1f"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="khq8thb0s"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="btx_tmvqx"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="fjw6n355n"/></g></mask><rect mask="url(#SVGi4nPxcQw)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:pen-tool-filled",
	});
}

export default Component;
