import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/o/o-ubi_rkq.css';
import '../../css/t/tta5zkqkd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="o-ubi_rkq"/><path class="tta5zkqkd"/><line x1="12" x2="13.5" y1="10.5" y2="8"/></g>`,
		"fallback": "nodo:bathroom-scale",
	});
}

export default Component;
