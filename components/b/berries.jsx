import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/z/zx4657bgy.css';
import '../../css/q/qho05jbab.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="zx4657bgy"/><path class="qho05jbab"/></g>`,
		"fallback": "nodo:berries",
	});
}

export default Component;
