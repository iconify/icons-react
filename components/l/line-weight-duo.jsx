import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/k/k3wldz88a.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/t/t7b4vubfq.css';
import '../../css/q/qjbp3l_df.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="k3wldz88a secondary"/><g class="dt0cm9dhy primary"><path class="t7b4vubfq"/><path class="qjbp3l_df"/></g>`,
		"fallback": "iconaut:line-weight-duo",
	});
}

export default Component;
