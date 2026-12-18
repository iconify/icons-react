import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/u/u3mabhb9v.css';
import '../../css/j/j2vodmu6g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="u3mabhb9v"/><line x1="6.5" x2="15" y1="6" y2="6"/><rect class="j2vodmu6g"/><line x1="12" x2="12" y1="8.5" y2="11"/><line x1="12" x2="12" y1="14.5" y2="20.5"/><line x1="9" x2="15" y1="20.5" y2="20.5"/></g>`,
		"fallback": "nodo:street-sign",
	});
}

export default Component;
