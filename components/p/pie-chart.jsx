import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/m/mv_lzlb9l.css';
import '../../css/o/o_vt39_3i.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="mv_lzlb9l"/><path class="o_vt39_3i"/></g>`,
		"fallback": "struq:pie-chart",
	});
}

export default Component;
