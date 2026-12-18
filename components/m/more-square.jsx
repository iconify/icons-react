import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/j/jgjjp7t-j.css';
import '../../css/k/kidhomdne.css';
import '../../css/k/k5cuun4bu.css';
import '../../css/v/v0p3tcxho.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="jgjjp7t-j"/><circle class="kidhomdne"/><circle class="k5cuun4bu"/><circle class="v0p3tcxho"/></g>`,
		"fallback": "nodo:more-square",
	});
}

export default Component;
