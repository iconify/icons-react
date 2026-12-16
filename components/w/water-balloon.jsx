import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/z/zl-lhcvdk.css';
import '../../css/t/tc880ykom.css';
import '../../css/m/mg9a3cb4z.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="wm-k zl-lhcvdk"/><path class="tc880ykom wm-a"/><path class="mg9a3cb4z wm-deco"/></g>`,
		"fallback": "withicons:water-balloon",
	});
}

export default Component;
