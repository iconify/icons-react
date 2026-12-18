import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/d/dvqfkrb0g.css';
import '../../css/l/la9tzobcy.css';
import '../../css/e/ecq-0id3i.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="dvqfkrb0g"/><path class="la9tzobcy"/><line x1="17.5" x2="21" y1="11.5" y2="11.5"/><path class="ecq-0id3i"/><line x1="7" x2="7" y1="9" y2="14"/><line x1="11" x2="11" y1="9" y2="14"/></g>`,
		"fallback": "nodo:motor",
	});
}

export default Component;
