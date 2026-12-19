import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/q/qgxyo_gfx.css';
import '../../css/q/q-gd6ac5d.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="qgxyo_gfx"/><path class="q-gd6ac5d"/></g>`,
		"fallback": "fmicon:ticket-twotone",
	});
}

export default Component;
