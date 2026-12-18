import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/b/br0k0qb3a.css';
import '../../css/i/ih-41zbto.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="br0k0qb3a"/><line x1="14.5" x2="17.5" y1="6.5" y2="9.5"/><path class="ih-41zbto"/></g>`,
		"fallback": "nodo:ai-writing",
	});
}

export default Component;
