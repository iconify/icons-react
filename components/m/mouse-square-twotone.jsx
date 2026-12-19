import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/e/ep7guybvk.css';
import '../../css/g/g2op99b2h.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ep7guybvk"/><path class="g2op99b2h"/></g>`,
		"fallback": "fmicon:mouse-square-twotone",
	});
}

export default Component;
