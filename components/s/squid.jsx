import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/h/hg69942cd.css';
import '../../css/z/zqr5jccqx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="hg69942cd"/><line x1="12" x2="12" y1="13.5" y2="21"/><path class="zqr5jccqx"/></g>`,
		"fallback": "nodo:squid",
	});
}

export default Component;
