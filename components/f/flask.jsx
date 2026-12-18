import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/m/mq8dv7bia.css';
import '../../css/x/xcgxl5ujd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="mq8dv7bia"/><line x1="8" x2="16" y1="3.5" y2="3.5"/><line x1="6.6" x2="17.4" y1="14" y2="14"/><circle class="xcgxl5ujd"/></g>`,
		"fallback": "nodo:flask",
	});
}

export default Component;
