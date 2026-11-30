import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/l/l8sdc_guz.css';
import '../../css/r/r11a989ab.css';
import '../../css/j/jl_saxbou.css';
import '../../css/l/le0bfnbaj.css';
import '../../css/h/h-zdm_vuy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="l8sdc_guz"/><path class="r11a989ab"/><path class="jl_saxbou"/><path class="le0bfnbaj"/><path class="l8sdc_guz"/><path class="h-zdm_vuy"/></g>`,
		"fallback": "kineticons:ethernet-duotone",
	});
}

export default Component;
