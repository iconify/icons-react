import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/p/pit-peb6o.css';
import '../../css/z/zwf_t_ftx.css';
import '../../css/n/nvbh12yny.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="pit-peb6o"/><path class="zwf_t_ftx"/><path class="nvbh12yny"/></g>`,
		"fallback": "fmicon:calendar-edit-bulk",
	});
}

export default Component;
