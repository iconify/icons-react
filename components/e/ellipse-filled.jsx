import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/c/cya6lob5k.css';
import '../../css/r/rcsj-4btv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="cya6lob5k"/><path class="rcsj-4btv"/></g>`,
		"fallback": "kineticons:ellipse-filled",
	});
}

export default Component;
