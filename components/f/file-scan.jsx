import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/y/yewt6ebkj.css';
import '../../css/l/l_pwxcbqx.css';
import '../../css/v/vaxpdgbpl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="wm-k yewt6ebkj"/><path class="l_pwxcbqx wm-a"/><path class="vaxpdgbpl wm-a"/></g>`,
		"fallback": "withicons:file-scan",
	});
}

export default Component;
