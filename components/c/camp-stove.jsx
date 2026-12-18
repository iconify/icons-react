import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/g/gm7ijbwhr.css';
import '../../css/v/v3io3_bqx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="gm7ijbwhr"/><line x1="12" x2="12" y1="13.5" y2="16.5"/><line x1="7" x2="17" y1="13.5" y2="13.5"/><path class="v3io3_bqx"/></g>`,
		"fallback": "nodo:camp-stove",
	});
}

export default Component;
