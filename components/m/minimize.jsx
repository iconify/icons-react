import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/s/s4prwacrf.css';
import '../../css/a/amymanb9z.css';
import '../../css/g/gjyxzhlxy.css';
import '../../css/l/lwwm1qnck.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="s4prwacrf"/><path class="amymanb9z"/><path class="gjyxzhlxy"/><path class="lwwm1qnck"/></g>`,
		"fallback": "biskit:minimize",
	});
}

export default Component;
