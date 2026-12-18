import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/w/wrfkiabvu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="wrfkiabvu"/><line x1="12" x2="12" y1="11" y2="16"/><line x1="9.5" x2="14.5" y1="13.5" y2="13.5"/></g>`,
		"fallback": "nodo:folder-plus",
	});
}

export default Component;
