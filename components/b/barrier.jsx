import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/g/gzp7oacgx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="gzp7oacgx"/><line x1="6.5" x2="9.5" y1="12.5" y2="6.5"/><line x1="11" x2="14" y1="12.5" y2="6.5"/><line x1="15.5" x2="18.5" y1="12.5" y2="6.5"/><line x1="6" x2="6" y1="12.5" y2="20.5"/><line x1="18" x2="18" y1="12.5" y2="20.5"/><line x1="4" x2="8" y1="20.5" y2="20.5"/><line x1="16" x2="20" y1="20.5" y2="20.5"/></g>`,
		"fallback": "nodo:barrier",
	});
}

export default Component;
