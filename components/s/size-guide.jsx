import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/l/lgxd-lbdb.css';
import '../../css/b/bbq-2zb3p.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="lgxd-lbdb"/><line x1="8.75" x2="15.25" y1="14" y2="14"/><path class="bbq-2zb3p"/></g>`,
		"fallback": "nodo:size-guide",
	});
}

export default Component;
