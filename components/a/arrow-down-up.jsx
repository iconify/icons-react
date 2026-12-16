import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/t_2lkqbxb.css';
import '../../css/l/lr0dixpwg.css';
import '../../css/n/nwzterxfr.css';
import '../../css/k/kf3rm-bjg.css';
import '../../css/t/t2hi95bef.css';
import '../../css/c/c5i2w1b_a.css';
import '../../css/a/aexe23bqk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="t_2lkqbxb"><path class="lr0dixpwg wm-shadow"/><path class="nwzterxfr"/><path class="kf3rm-bjg"/><path class="t2hi95bef"/><path class="c5i2w1b_a wm-shine"/><path class="aexe23bqk wm-deco"/></g>`,
		"fallback": "withicons-sticker:arrow-down-up",
	});
}

export default Component;
