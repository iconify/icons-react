import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/t/th9ncey-d.css';
import '../../css/x/xc65j5c7r.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="th9ncey-d"/><path class="th9ncey-d"/><path class="xc65j5c7r"/></g>`,
		"fallback": "kineticons:tag-duotone",
	});
}

export default Component;
