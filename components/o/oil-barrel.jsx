import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/o/o9j0d4xbo.css';
import '../../css/r/rebdgbcjh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="o9j0d4xbo"/><line x1="5" x2="19" y1="7.5" y2="7.5"/><line x1="5" x2="19" y1="16.5" y2="16.5"/><path class="rebdgbcjh"/></g>`,
		"fallback": "nodo:oil-barrel",
	});
}

export default Component;
