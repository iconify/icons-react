import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/c/c-5kljtjr.css';
import '../../css/c/c9lsv7b7p.css';
import '../../css/b/bf-rfj44v.css';
import '../../css/v/vpf7fo44g.css';
import '../../css/q/qtlrvs3tm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="c-5kljtjr"/><path class="c9lsv7b7p"/><circle class="bf-rfj44v"/><circle class="vpf7fo44g"/><circle class="qtlrvs3tm"/></g>`,
		"fallback": "nodo:tambourine",
	});
}

export default Component;
