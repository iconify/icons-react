import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/j/jgjjp7t-j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="jgjjp7t-j"/><line x1="3.88" x2="20.12" y1="20.12" y2="3.88"/><line x1="6" x2="11" y1="8.5" y2="8.5"/><line x1="8.5" x2="8.5" y1="6" y2="11"/><line x1="13" x2="18" y1="15.5" y2="15.5"/></g>`,
		"fallback": "nodo:exposure",
	});
}

export default Component;
