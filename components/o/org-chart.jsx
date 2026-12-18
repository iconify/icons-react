import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/x/xl9kykb9x.css';
import '../../css/o/ok219mbzl.css';
import '../../css/j/jzcm0vbrk.css';
import '../../css/g/gip1qbbcn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="xl9kykb9x"/><rect class="ok219mbzl"/><rect class="jzcm0vbrk"/><line x1="12" x2="12" y1="7.5" y2="12"/><path class="gip1qbbcn"/></g>`,
		"fallback": "nodo:org-chart",
	});
}

export default Component;
