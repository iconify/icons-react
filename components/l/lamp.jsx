import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/a/aql-eyscs.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="aql-eyscs"/><line x1="12" x2="12" y1="12" y2="20.5"/><line x1="8" x2="16" y1="20.5" y2="20.5"/></g>`,
		"fallback": "nodo:lamp",
	});
}

export default Component;
