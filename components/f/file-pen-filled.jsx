import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/c/ckmuszbxy.css';
import '../../css/s/s38682b7w.css';
import '../../css/x/xkyl7obgm.css';
import '../../css/v/vqo-pnx5v.css';
import '../../css/t/t_69hpuni.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGPTQctblX" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="ckmuszbxy"/></mask><g mask="url(#SVGPTQctblX)"><path class="s38682b7w"/><path class="xkyl7obgm"/><path class="vqo-pnx5v"/></g><path class="t_69hpuni"/></g>`,
		"fallback": "kineticons:file-pen-filled",
	});
}

export default Component;
