import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/b/b7zd84ork.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="b7zd84ork"/><line x1="5" x2="5" y1="11" y2="13"/><line x1="8.5" x2="8.5" y1="9" y2="15"/><line x1="12" x2="12" y1="6.5" y2="17.5"/><line x1="15.5" x2="15.5" y1="8.5" y2="15.5"/><line x1="19" x2="19" y1="11" y2="13"/></g>`,
		"fallback": "nodo:voice-id",
	});
}

export default Component;
