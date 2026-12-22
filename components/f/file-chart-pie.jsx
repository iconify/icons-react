import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/j/j2nt178kg.css';
import '../../css/p/p3y5ophhm.css';
import '../../css/s/s73ylbbjz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="j2nt178kg"/><path class="p3y5ophhm"/><path class="s73ylbbjz"/></g>`,
		"fallback": "matita:file-chart-pie",
	});
}

export default Component;
