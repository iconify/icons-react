import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/b/b435hcbjt.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/b8wsn_bym.css';
import '../../css/v/voxmqdtla.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="b435hcbjt secondary"/><g class="dt0cm9dhy primary"><path class="b8wsn_bym"/><path class="voxmqdtla"/></g>`,
		"fallback": "iconaut:grok-duo",
	});
}

export default Component;
