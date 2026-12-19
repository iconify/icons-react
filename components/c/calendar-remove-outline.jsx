import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/e/ehv63zb4k.css';
import '../../css/k/kuwdtqbjv.css';
import '../../css/r/rl5sw13kk.css';
import '../../css/p/p--1deb_m.css';
import '../../css/s/suystt9ym.css';
import '../../css/s/sy5peybxn.css';
import '../../css/f/ft-70-bre.css';
import '../../css/t/tzn5rij9k.css';
import '../../css/c/c0b1aacvd.css';
import '../../css/g/ggj46ebud.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="ehv63zb4k"/><path class="kuwdtqbjv"/><path class="rl5sw13kk"/><path class="p--1deb_m"/><path class="suystt9ym"/><path class="sy5peybxn"/><path class="ft-70-bre"/><path class="tzn5rij9k"/><path class="c0b1aacvd"/><path class="ggj46ebud"/></g>`,
		"fallback": "fmicon:calendar-remove-outline",
	});
}

export default Component;
