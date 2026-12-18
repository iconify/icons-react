import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/u/uq79wlb_l.css';
import '../../css/t/tj8v-hbye.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="uq79wlb_l"/><line x1="2.75" x2="9" y1="15.5" y2="15.5"/><line x1="15" x2="21.25" y1="15.5" y2="15.5"/><path class="tj8v-hbye"/></g>`,
		"fallback": "nodo:git-cherry-pick",
	});
}

export default Component;
