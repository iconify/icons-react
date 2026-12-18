import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/f/fjq6ugujq.css';
import '../../css/h/h3s_qfbzc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="fjq6ugujq"/><path class="h3s_qfbzc"/></g>`,
		"fallback": "biskit:arrow-right",
	});
}

export default Component;
