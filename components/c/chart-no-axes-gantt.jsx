import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/e/e2axebf_v.css';
import '../../css/v/v9u-s_bzi.css';
import '../../css/n/nmy9h4b3s.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="e2axebf_v"/><path class="v9u-s_bzi"/><path class="nmy9h4b3s"/></g>`,
		"fallback": "matita:chart-no-axes-gantt",
	});
}

export default Component;
