import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/i/i26qmccye.css';
import '../../css/q/q3k56obul.css';
import '../../css/s/sk3e4p2lr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="i26qmccye"/><path class="q3k56obul"/><path class="sk3e4p2lr"/></g>`,
		"fallback": "kubai-line:shield-keyhole",
	});
}

export default Component;
