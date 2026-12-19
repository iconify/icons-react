import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/g/g2op99b2h.css';
import '../../css/k/kihr2vy3n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="g2op99b2h"/><path class="kihr2vy3n"/></g>`,
		"fallback": "fmicon:mouse-circle-twotone",
	});
}

export default Component;
