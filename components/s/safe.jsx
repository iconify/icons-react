import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/g/gzszwmmax.css';
import '../../css/x/xp0fpzb4y.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="gzszwmmax"/><circle class="xp0fpzb4y"/><line x1="17" x2="17" y1="9.25" y2="13.25"/><line x1="6.5" x2="6.5" y1="19" y2="20.75"/><line x1="17.5" x2="17.5" y1="19" y2="20.75"/></g>`,
		"fallback": "nodo:safe",
	});
}

export default Component;
