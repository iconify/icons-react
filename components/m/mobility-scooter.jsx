import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/d/dr7awib4b.css';
import '../../css/b/bbdeidbub.css';
import '../../css/d/db7xmbcnx.css';
import '../../css/z/zfvvn6a6m.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="dr7awib4b"/><circle class="bbdeidbub"/><line x1="4" x2="18.75" y1="14.75" y2="14.75"/><path class="db7xmbcnx"/><line x1="8.5" x2="8.5" y1="11.5" y2="14.75"/><path class="zfvvn6a6m"/><line x1="14.75" x2="18.25" y1="6.5" y2="6.5"/></g>`,
		"fallback": "nodo:mobility-scooter",
	});
}

export default Component;
