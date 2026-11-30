import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/t/t8g7a7-ce.css';
import '../../css/v/v5ffh9nan.css';
import '../../css/r/rj-2y8_ym.css';
import '../../css/y/y6e3kecwn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="t8g7a7-ce"/><path class="v5ffh9nan"/><path class="rj-2y8_ym"/><path class="t8g7a7-ce"/><path class="y6e3kecwn"/></g>`,
		"fallback": "kineticons:radio-receiver-duotone",
	});
}

export default Component;
