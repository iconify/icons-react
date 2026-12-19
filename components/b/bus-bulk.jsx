import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/r/r4pyq_z-h.css';
import '../../css/i/ibxvsivjt.css';
import '../../css/c/c-w-gbchf.css';
import '../../css/c/cywadsjcm.css';
import '../../css/v/v_ahdxbmc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="r4pyq_z-h"/><path class="ibxvsivjt"/><path class="c-w-gbchf"/><path class="cywadsjcm"/><path class="v_ahdxbmc"/></g>`,
		"fallback": "fmicon:bus-bulk",
	});
}

export default Component;
