import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/u/uhvf3641p.css';
import '../../css/e/ey8lhklok.css';
import '../../css/j/j2bpycycd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="uhvf3641p"/><path class="ey8lhklok"/><path class="j2bpycycd"/></g>`,
		"fallback": "biskit:shield-key",
	});
}

export default Component;
