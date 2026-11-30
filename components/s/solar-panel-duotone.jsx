import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/o/oscdracci.css';
import '../../css/y/yb8-vfpvx.css';
import '../../css/m/m4-93pbsl.css';
import '../../css/f/fa87usbuj.css';
import '../../css/i/i80nvzphb.css';
import '../../css/k/kh40n_bqs.css';
import '../../css/p/pnu1-7bml.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="oscdracci"/><path class="yb8-vfpvx"/><path class="m4-93pbsl"/><path class="fa87usbuj"/><path class="i80nvzphb"/><path class="oscdracci"/><path class="kh40n_bqs"/><path class="pnu1-7bml"/></g>`,
		"fallback": "kineticons:solar-panel-duotone",
	});
}

export default Component;
