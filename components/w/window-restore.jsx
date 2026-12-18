import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/r/rplulnbjg.css';
import '../../css/l/llp66obyn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="rplulnbjg"/><line x1="3" x2="16" y1="12.5" y2="12.5"/><path class="llp66obyn"/></g>`,
		"fallback": "nodo:window-restore",
	});
}

export default Component;
