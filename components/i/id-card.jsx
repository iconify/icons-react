import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/s/sfuyqj3rc.css';
import '../../css/t/ta39h8tvh.css';
import '../../css/s/s7a0sybin.css';
import '../../css/e/e6zv3k_wt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="sfuyqj3rc"/><circle class="ta39h8tvh"/><path class="s7a0sybin"/><line x1="13.25" x2="13.25" y1="7.75" y2="11.25"/><path class="e6zv3k_wt"/><line x1="13.25" x2="18.25" y1="14.75" y2="14.75"/></g>`,
		"fallback": "nodo:id-card",
	});
}

export default Component;
