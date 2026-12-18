import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/r/ri0-qobwu.css';
import '../../css/m/mzh-p02xq.css';
import '../../css/c/cce65b36h.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="ri0-qobwu"/><rect class="mzh-p02xq"/><rect class="cce65b36h"/></g>`,
		"fallback": "nodo:layout-panel-left",
	});
}

export default Component;
