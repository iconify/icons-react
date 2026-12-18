import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/l/lxh7k0b2o.css';
import '../../css/j/jn6on7b5g.css';
import '../../css/p/pecr6-0bg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="lxh7k0b2o"/><line x1="10.25" x2="10.25" y1="8.25" y2="13.75"/><line x1="13.75" x2="13.75" y1="4.5" y2="13.75"/><circle class="jn6on7b5g"/><path class="pecr6-0bg"/></g>`,
		"fallback": "nodo:whole-word",
	});
}

export default Component;
