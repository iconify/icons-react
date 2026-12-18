import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/l/lb_5ccc9w.css';
import '../../css/v/v9u_93b7u.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="lb_5ccc9w"/><path class="v9u_93b7u"/></g>`,
		"fallback": "nodo:user-question",
	});
}

export default Component;
