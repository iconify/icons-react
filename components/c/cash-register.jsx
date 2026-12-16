import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/y/ylb-gcc9n.css';
import '../../css/k/ke2hjbcdf.css';
import '../../css/h/h6yp7rbat.css';
import '../../css/t/t0avfbc7x.css';
import '../../css/j/jgtis7b9v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="ylb-gcc9n"/><path class="ke2hjbcdf wm-shine"/><path class="h6yp7rbat wm-k"/><path class="t0avfbc7x wm-a"/><path class="jgtis7b9v wm-deco"/></g>`,
		"fallback": "withicons-kawaii:cash-register",
	});
}

export default Component;
