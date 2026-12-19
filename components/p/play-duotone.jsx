import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/i/itrp27tbe.css';
import '../../css/a/a0x2f_b2k.css';
import '../../css/m/max8q7b1z.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="itrp27tbe"/><path class="a0x2f_b2k"/></g><path class="max8q7b1z"/></g>`,
		"fallback": "fmicon:play-duotone",
	});
}

export default Component;
