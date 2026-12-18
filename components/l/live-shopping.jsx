import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/g/ggeyoc39u.css';
import '../../css/v/vpf7fo44g.css';
import '../../css/w/wtl1l5b-j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ggeyoc39u"/><circle class="vpf7fo44g"/><path class="wtl1l5b-j"/></g>`,
		"fallback": "nodo:live-shopping",
	});
}

export default Component;
