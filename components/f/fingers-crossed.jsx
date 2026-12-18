import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/e/em00lgcqz.css';
import '../../css/i/iu0uzwp_x.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="em00lgcqz"/><line x1="18.25" x2="18.25" y1="13.25" y2="14.75"/><path class="iu0uzwp_x"/></g>`,
		"fallback": "nodo:fingers-crossed",
	});
}

export default Component;
