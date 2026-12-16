import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/c/cif8lmbll.css';
import '../../css/q/quq_9ubkx.css';
import '../../css/i/i36zuubot.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="cif8lmbll"/><path class="quq_9ubkx"/><path class="i36zuubot"/></g>`,
		"fallback": "withicons-bauhaus:redo-2",
	});
}

export default Component;
