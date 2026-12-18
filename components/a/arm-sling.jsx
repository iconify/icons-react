import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/m/mdd9rz7mo.css';
import '../../css/x/x6dci7t0n.css';
import '../../css/y/yvsf9nbdj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="mdd9rz7mo"/><path class="x6dci7t0n"/><path class="yvsf9nbdj"/></g>`,
		"fallback": "nodo:arm-sling",
	});
}

export default Component;
