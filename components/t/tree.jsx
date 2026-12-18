import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/s/s262rl-xi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="s262rl-xi"/><line x1="12" x2="12" y1="21.25" y2="11.5"/><line x1="12" x2="9.75" y1="15.5" y2="13.5"/></g>`,
		"fallback": "nodo:tree",
	});
}

export default Component;
