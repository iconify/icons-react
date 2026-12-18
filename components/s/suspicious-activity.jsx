import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/a/a08dc5bdr.css';
import '../../css/b/b5061ccii.css';
import '../../css/m/m4w18t1tv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="a08dc5bdr"/><path class="b5061ccii"/><line x1="19.25" x2="19.25" y1="4.5" y2="13"/><circle class="m4w18t1tv"/></g>`,
		"fallback": "nodo:suspicious-activity",
	});
}

export default Component;
