import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/u/utma7hbgp.css';
import '../../css/z/zvq81lbtd.css';
import '../../css/l/l8b1wbbsr.css';
import '../../css/o/orvr3vbfs.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="utma7hbgp"/><path class="zvq81lbtd"/><path class="l8b1wbbsr"/><path class="orvr3vbfs"/></g>`,
		"fallback": "kubai-duotone:chart-gantt",
	});
}

export default Component;
