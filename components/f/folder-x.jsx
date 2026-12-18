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
		"content": `<g class="hntgybcog"><path class="wrfkiabvu"/><line x1="10" x2="14" y1="11.5" y2="15.5"/><line x1="14" x2="10" y1="11.5" y2="15.5"/></g>`,
		"fallback": "nodo:folder-x",
	});
}

export default Component;
