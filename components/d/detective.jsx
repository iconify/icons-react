import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/m/m9hng_bei.css';
import '../../css/b/ba-xqzbas.css';
import '../../css/l/l7_50idya.css';
import '../../css/k/kegf_uqfr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="m9hng_bei"/><path class="ba-xqzbas"/><path class="l7_50idya"/><path class="kegf_uqfr"/></g>`,
		"fallback": "kubai-line:detective",
	});
}

export default Component;
