import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/z/zwf_t_ftx.css';
import '../../css/p/pit-peb6o.css';
import '../../css/c/cqe1g96ci.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="zwf_t_ftx"/><path class="pit-peb6o"/><path class="cqe1g96ci"/></g>`,
		"fallback": "fmicon:calendar-search-bulk",
	});
}

export default Component;
