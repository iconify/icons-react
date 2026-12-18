import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/c/cs2ostb_a.css';
import '../../css/l/l4o_zac_l.css';
import '../../css/f/fowo-6w1j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="cs2ostb_a"/><path class="l4o_zac_l"/><path class="fowo-6w1j"/></g>`,
		"fallback": "biskit:refresh-cw-square",
	});
}

export default Component;
