import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/a/anes74b4o.css';
import '../../css/s/s28lbl6bu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="anes74b4o"/><path class="s28lbl6bu"/></g>`,
		"fallback": "nodo:hammer",
	});
}

export default Component;
