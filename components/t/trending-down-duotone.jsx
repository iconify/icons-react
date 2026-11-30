import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/l/l8ghmpjoq.css';
import '../../css/a/astq7o5ja.css';
import '../../css/a/acontm-2q.css';
import '../../css/s/satbe420g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="l8ghmpjoq"/><path class="astq7o5ja"/><path class="acontm-2q"/><path class="satbe420g"/></g>`,
		"fallback": "kineticons:trending-down-duotone",
	});
}

export default Component;
