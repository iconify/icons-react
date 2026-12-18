import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/j/jgjjp7t-j.css';
import '../../css/h/h818b6a5x.css';
import '../../css/w/w7u0-7lvs.css';
import '../../css/h/h12vrdf2z.css';
import '../../css/k/kgi2f4b0m.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="jgjjp7t-j"/><rect class="h818b6a5x"/><rect class="w7u0-7lvs"/><rect class="h12vrdf2z"/><rect class="kgi2f4b0m"/></g>`,
		"fallback": "nodo:monorepo",
	});
}

export default Component;
