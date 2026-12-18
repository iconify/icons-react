import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/i/iuenogdrb.css';
import '../../css/c/ci_b5cbli.css';
import '../../css/h/h7wqe9wcf.css';
import '../../css/d/d31fz3s-p.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="iuenogdrb"/><path class="ci_b5cbli"/><path class="h7wqe9wcf"/><path class="d31fz3s-p"/></g>`,
		"fallback": "biskit:cash",
	});
}

export default Component;
