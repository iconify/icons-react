import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/r/r0n-72byn.css';
import '../../css/d/de5z9ab9t.css';
import '../../css/p/p18vgsr-x.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="r0n-72byn"/><rect class="de5z9ab9t"/><path class="p18vgsr-x"/></g>`,
		"fallback": "nodo:jump-rope",
	});
}

export default Component;
