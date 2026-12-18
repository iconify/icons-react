import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/n/nktyzl17b.css';
import '../../css/w/wi-btgsrw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="nktyzl17b"/><line x1="8.5" x2="15.5" y1="12.75" y2="12.75"/><path class="wi-btgsrw"/><line x1="8.75" x2="15.25" y1="16" y2="16"/><line x1="10" x2="10" y1="10" y2="12.75"/><line x1="14" x2="14" y1="10" y2="12.75"/></g>`,
		"fallback": "nodo:dental-implant",
	});
}

export default Component;
