import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/l/lf27g95lg.css';
import '../../css/k/k4t0nbphb.css';
import '../../css/t/tp7dcblew.css';
import '../../css/v/vfx-kbbzr.css';
import '../../css/o/o648647cb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="lf27g95lg"/><path class="k4t0nbphb"/><path class="k4t0nbphb"/><path class="tp7dcblew"/><path class="vfx-kbbzr"/><path class="o648647cb"/></g>`,
		"fallback": "kineticons:file-pen-line-duotone",
	});
}

export default Component;
