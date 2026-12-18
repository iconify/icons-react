import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/u/uaguv5bgl.css';
import '../../css/m/mb3cksk8y.css';
import '../../css/f/fhgx8cc5d.css';
import '../../css/l/lrbtwvsnx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="uaguv5bgl"/><path class="mb3cksk8y"/><path class="fhgx8cc5d"/><path class="lrbtwvsnx"/></g>`,
		"fallback": "biskit:bed",
	});
}

export default Component;
