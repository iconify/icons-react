import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/f/fz-sve5ua.css';
import '../../css/g/gtl74zs9g.css';
import '../../css/l/lzpoad8oa.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="fz-sve5ua"/><path class="gtl74zs9g"/><path class="lzpoad8oa"/></g>`,
		"fallback": "nodo:wireless-charger",
	});
}

export default Component;
