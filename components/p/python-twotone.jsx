import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/r/ro_2__bng.css';
import '../../css/c/cmg42h2qh.css';
import '../../css/f/fneegacss.css';
import '../../css/e/eq3ogkndm.css';
import '../../css/j/j4a6qy6fo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ro_2__bng"/><path class="cmg42h2qh"/><path class="fneegacss"/><path class="eq3ogkndm"/><path class="j4a6qy6fo"/></g>`,
		"fallback": "fmicon:python-twotone",
	});
}

export default Component;
