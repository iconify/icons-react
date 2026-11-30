import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/e/erl66-z4k.css';
import '../../css/n/nyr8osnsm.css';
import '../../css/u/ulbqidbmj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="erl66-z4k"/><path class="nyr8osnsm"/><path class="ulbqidbmj"/></g>`,
		"fallback": "kineticons:chart-no-axes-column-increasing",
	});
}

export default Component;
