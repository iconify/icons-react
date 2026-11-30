import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/g/gvgmdxfne.css';
import '../../css/z/z1f6z9k-o.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="gvgmdxfne"/><path class="z1f6z9k-o"/></g>`,
		"fallback": "kineticons:bone-filled",
	});
}

export default Component;
