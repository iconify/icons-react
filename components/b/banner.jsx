import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/h/hxw2v5m2w.css';
import '../../css/a/a161p1bte.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="hxw2v5m2w"/><line x1="6" x2="12.5" y1="9.5" y2="9.5"/><line x1="15.5" x2="17.5" y1="8.5" y2="10.5"/><line x1="17.5" x2="15.5" y1="8.5" y2="10.5"/><path class="a161p1bte"/></g>`,
		"fallback": "nodo:banner",
	});
}

export default Component;
