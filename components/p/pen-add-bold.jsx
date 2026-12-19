import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/b/bie38c9ud.css';
import '../../css/v/vd8knob0s.css';
import '../../css/d/dsm1y1bxp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="bie38c9ud"/><path class="vd8knob0s"/><path class="dsm1y1bxp"/></g>`,
		"fallback": "fmicon:pen-add-bold",
	});
}

export default Component;
