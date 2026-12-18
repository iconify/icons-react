import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/a/ahz1vyb8d.css';
import '../../css/r/rs-d_y_0o.css';
import '../../css/a/a1yyu0b7q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="ahz1vyb8d"/><circle class="rs-d_y_0o"/><path class="a1yyu0b7q"/></g>`,
		"fallback": "nodo:award",
	});
}

export default Component;
