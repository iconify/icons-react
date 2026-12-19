import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/q/qkllh3m2d.css';
import '../../css/f/fjeljebju.css';
import '../../css/y/y4r_9bbxp.css';
import '../../css/p/pjw5klbkg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="qkllh3m2d"/><path class="fjeljebju"/><path class="y4r_9bbxp"/><path class="pjw5klbkg"/></g>`,
		"fallback": "fmicon:receive-square-2",
	});
}

export default Component;
