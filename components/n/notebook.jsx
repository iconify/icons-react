import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/s/sibfztx0o.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="sibfztx0o"/><line x1="4" x2="8" y1="7.5" y2="7.5"/><line x1="4" x2="8" y1="12" y2="12"/><line x1="4" x2="8" y1="16.5" y2="16.5"/></g>`,
		"fallback": "nodo:notebook",
	});
}

export default Component;
