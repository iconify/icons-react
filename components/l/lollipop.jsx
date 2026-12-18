import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/x/xo9bvn1yl.css';
import '../../css/j/jkjezzrey.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="xo9bvn1yl"/><path class="jkjezzrey"/><line x1="14.95" x2="20.5" y1="14.95" y2="20.5"/></g>`,
		"fallback": "nodo:lollipop",
	});
}

export default Component;
