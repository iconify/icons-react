import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/d/dr57a805n.css';
import '../../css/k/kuihr8p0u.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="dr57a805n"/><path class="kuihr8p0u"/></g>`,
		"fallback": "nodo:slice-tool",
	});
}

export default Component;
