import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/y/yr9xbnbbl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="yr9xbnbbl"/><line x1="10.25" x2="9" y1="4.5" y2="19.5"/><line x1="13.75" x2="15" y1="4.5" y2="19.5"/><line x1="4.75" x2="19.25" y1="12" y2="12"/></g>`,
		"fallback": "nodo:perspective",
	});
}

export default Component;
