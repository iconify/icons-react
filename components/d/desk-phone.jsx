import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/h/h-84ovkbu.css';
import '../../css/s/slog7eb0l.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="h-84ovkbu"/><circle class="slog7eb0l"/></g>`,
		"fallback": "nodo:desk-phone",
	});
}

export default Component;
