import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/a/abm-pabof.css';
import '../../css/s/skfyzn-uk.css';
import '../../css/r/rcxmulrsn.css';
import '../../css/l/l0ay_5b3e.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="abm-pabof"/><path class="skfyzn-uk"/><path class="rcxmulrsn"/><path class="l0ay_5b3e"/></g>`,
		"fallback": "kubai-line:bed-single",
	});
}

export default Component;
