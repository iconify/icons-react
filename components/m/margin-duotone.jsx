import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bp40q4rof.css';
import '../../css/s/si1p-b0_j.css';
import '../../css/l/l_9_psbce.css';
import '../../css/d/d56_pbcee.css';
import '../../css/x/xslfg2evh.css';
import '../../css/r/rjrs_5bsc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><rect class="bp40q4rof"/><path class="si1p-b0_j"/><path class="l_9_psbce"/><path class="d56_pbcee"/><path class="xslfg2evh"/><path class="rjrs_5bsc"/></g>`,
		"fallback": "kineticons:margin-duotone",
	});
}

export default Component;
