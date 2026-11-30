import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/e/evnx8lb1m.css';
import '../../css/a/a9p8q3b9l.css';
import '../../css/o/oh-y_ac-l.css';
import '../../css/p/pjrxerenr.css';
import '../../css/k/k4t0nbphb.css';
import '../../css/v/vfx-kbbzr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGL8PcNbbB" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="evnx8lb1m"/><path class="a9p8q3b9l"/></mask><g mask="url(#SVGL8PcNbbB)"><path class="oh-y_ac-l"/><path class="pjrxerenr"/><path class="k4t0nbphb"/></g><path class="vfx-kbbzr"/></g>`,
		"fallback": "kineticons:file-pen-line-filled",
	});
}

export default Component;
