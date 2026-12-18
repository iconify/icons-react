import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/n/naol9jbrf.css';
import '../../css/t/t-hqg6rof.css';
import '../../css/k/k05evjbyu.css';
import '../../css/m/m8kqzfu0t.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="naol9jbrf"/><path class="t-hqg6rof"/><rect class="k05evjbyu"/><path class="m8kqzfu0t"/></g>`,
		"fallback": "nodo:film-negative",
	});
}

export default Component;
