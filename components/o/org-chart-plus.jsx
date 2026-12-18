import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/x/xl9kykb9x.css';
import '../../css/o/ok219mbzl.css';
import '../../css/p/pct4wu7_j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="xl9kykb9x"/><rect class="ok219mbzl"/><line x1="12" x2="12" y1="7.5" y2="12"/><path class="pct4wu7_j"/></g>`,
		"fallback": "nodo:org-chart-plus",
	});
}

export default Component;
