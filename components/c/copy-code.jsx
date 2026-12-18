import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/u/u0pc7-euq.css';
import '../../css/y/ymj_8-zmf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="u0pc7-euq"/><path class="ymj_8-zmf"/></g>`,
		"fallback": "nodo:copy-code",
	});
}

export default Component;
