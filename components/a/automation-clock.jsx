import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/d/d_565hi7s.css';
import '../../css/s/sgzfotbia.css';
import '../../css/a/am7e-zb7u.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="d_565hi7s"/><path class="sgzfotbia"/><path class="am7e-zb7u"/></g>`,
		"fallback": "nodo:automation-clock",
	});
}

export default Component;
