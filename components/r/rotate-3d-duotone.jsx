import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/k/kmkumybqt.css';
import '../../css/e/enwvyywsc.css';
import '../../css/f/fjpfiybfx.css';
import '../../css/y/ycu58f9ha.css';
import '../../css/u/useqvgfse.css';
import '../../css/h/h7-z6n-ot.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="kmkumybqt"/><path class="enwvyywsc"/><path class="fjpfiybfx"/><path class="ycu58f9ha"/><path class="useqvgfse"/><path class="h7-z6n-ot"/></g>`,
		"fallback": "kineticons:rotate-3d-duotone",
	});
}

export default Component;
