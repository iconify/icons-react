import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/u/uz8t0yiof.css';
import '../../css/f/f9jykh60g.css';
import '../../css/s/s1zc9ibxu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="uz8t0yiof"/><path class="f9jykh60g"/><circle class="s1zc9ibxu"/><line x1="3" x2="21" y1="3" y2="21"/></g>`,
		"fallback": "nodo:image-off",
	});
}

export default Component;
