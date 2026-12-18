import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/h/hld99_z5r.css';
import '../../css/j/jnkqekgzy.css';
import '../../css/j/jlyr9zb8i.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="hld99_z5r"/><path class="jnkqekgzy"/><path class="jlyr9zb8i"/></g>`,
		"fallback": "biskit:card-check-2",
	});
}

export default Component;
