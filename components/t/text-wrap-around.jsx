import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/k/k6bkfaboy.css';
import '../../css/x/xclrlhwyp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="k6bkfaboy"/><path class="xclrlhwyp"/><line x1="3.5" x2="20.5" y1="4.5" y2="4.5"/><line x1="15" x2="20.5" y1="9.5" y2="9.5"/><line x1="15" x2="20.5" y1="14.5" y2="14.5"/><line x1="3.5" x2="20.5" y1="19.5" y2="19.5"/></g>`,
		"fallback": "nodo:text-wrap-around",
	});
}

export default Component;
