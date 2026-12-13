import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d7wrkytyw.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/v/vg7no3btu.css';
import '../../css/a/avoadbc2z.css';
import '../../css/d/dsojh_b0n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="d7wrkytyw secondary"/><g class="dt0cm9dhy primary"><path class="vg7no3btu"/><path class="avoadbc2z"/><path class="dsojh_b0n"/></g>`,
		"fallback": "iconaut:notion-duo",
	});
}

export default Component;
