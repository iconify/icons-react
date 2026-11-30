import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/j/jqq_o1bvl.css';
import '../../css/w/wlwb-_mrg.css';
import '../../css/i/iqdfgrbsv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="jqq_o1bvl"/><path class="wlwb-_mrg"/><path class="iqdfgrbsv"/></g>`,
		"fallback": "iconaut:message-cog",
	});
}

export default Component;
