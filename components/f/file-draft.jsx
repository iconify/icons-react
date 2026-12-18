import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/u/u1t7jqjif.css';
import '../../css/l/l5mzz8bog.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="u1t7jqjif"/><path class="l5mzz8bog"/><line x1="8.5" x2="13" y1="11.5" y2="11.5"/></g>`,
		"fallback": "nodo:file-draft",
	});
}

export default Component;
