import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/g/gt38f2q5p.css';
import '../../css/r/rqzj68byi.css';
import '../../css/p/pxyheqb6v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="gt38f2q5p"/><path class="rqzj68byi"/><path class="pxyheqb6v"/></g>`,
		"fallback": "fmicon:frame",
	});
}

export default Component;
