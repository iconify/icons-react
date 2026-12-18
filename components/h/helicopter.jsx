import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/g/gttkf2d7j.css';
import '../../css/n/n4aq8fb5z.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="gttkf2d7j"/><line x1="3.5" x2="17.5" y1="4" y2="4"/><line x1="10.5" x2="10.5" y1="4" y2="7.5"/><line x1="15" x2="20.5" y1="10.5" y2="10.5"/><line x1="20.5" x2="20.5" y1="8" y2="13"/><path class="n4aq8fb5z"/><line x1="7.5" x2="7.5" y1="16.5" y2="19.75"/><line x1="13" x2="13" y1="16.5" y2="19.75"/></g>`,
		"fallback": "nodo:helicopter",
	});
}

export default Component;
