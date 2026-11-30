import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/z/zict2q9lv.css';
import '../../css/e/es878sbwz.css';
import '../../css/q/q9g4znezg.css';
import '../../css/s/s2ajcebjn.css';
import '../../css/x/xdloacchw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="zict2q9lv"/><path class="es878sbwz"/><path class="q9g4znezg"/><path class="s2ajcebjn"/><path class="xdloacchw"/><path class="zict2q9lv"/></g>`,
		"fallback": "kineticons:id-card-duotone",
	});
}

export default Component;
