import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/s/sprqv0bxb.css';
import '../../css/m/mwb75dbvf.css';
import '../../css/p/p_d4r1w9x.css';
import '../../css/s/s4mi5qfth.css';
import '../../css/s/stqcb1s1d.css';
import '../../css/d/d9q8a5b6e.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="sprqv0bxb"/><path class="mwb75dbvf"/><path class="p_d4r1w9x"/><path class="s4mi5qfth"/><path class="stqcb1s1d"/><path class="d9q8a5b6e"/></g>`,
		"fallback": "kineticons:numbers-duotone",
	});
}

export default Component;
