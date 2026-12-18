import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/w/wrfkiabvu.css';
import '../../css/p/pe5j7tbxk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="wrfkiabvu"/><path class="pe5j7tbxk"/><line x1="10.5" x2="13.5" y1="13.25" y2="13.25"/><line x1="10.5" x2="13.5" y1="15.75" y2="15.75"/></g>`,
		"fallback": "nodo:folder-documents",
	});
}

export default Component;
