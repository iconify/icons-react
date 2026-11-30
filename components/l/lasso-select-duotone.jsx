import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bp40q4rof.css';
import '../../css/g/gq2vj8bts.css';
import '../../css/v/vacb_bclb.css';
import '../../css/v/vzo9kwb5v.css';
import '../../css/g/g8il54r6z.css';
import '../../css/a/a664i5b6y.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><rect class="bp40q4rof"/><path class="gq2vj8bts"/><path class="vacb_bclb"/><path class="vzo9kwb5v"/><path class="g8il54r6z"/><path class="a664i5b6y"/></g>`,
		"fallback": "kineticons:lasso-select-duotone",
	});
}

export default Component;
