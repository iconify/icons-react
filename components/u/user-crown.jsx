import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/z/z6httfbqu.css';
import '../../css/r/reu_a3bdq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="z6httfbqu"/><path class="reu_a3bdq"/></g>`,
		"fallback": "nodo:user-crown",
	});
}

export default Component;
