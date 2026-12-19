import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/p/pxyheqb6v.css';
import '../../css/o/osjfx7bre.css';
import '../../css/e/enq3lccae.css';
import '../../css/h/h9j55pb7t.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="pxyheqb6v"/><path class="osjfx7bre"/><path class="enq3lccae"/><path class="h9j55pb7t"/></g>`,
		"fallback": "fmicon:xd",
	});
}

export default Component;
