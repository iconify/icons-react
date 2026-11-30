import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/k/kou2_rt0u.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/v/vm7_ilbsa.css';
import '../../css/g/g7n8lw4fg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="kou2_rt0u secondary"/><g class="dt0cm9dhy primary"><path class="vm7_ilbsa"/><path class="g7n8lw4fg"/></g>`,
		"fallback": "iconaut:line-start-diamond-duo",
	});
}

export default Component;
