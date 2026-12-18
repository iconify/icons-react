import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/h/hqv7abc5t.css';
import '../../css/a/a77d6tbwf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="hqv7abc5t"/><line x1="5" x2="13" y1="11.5" y2="11.5"/><line x1="5" x2="13" y1="15.5" y2="15.5"/><path class="a77d6tbwf"/><line x1="2.75" x2="21.25" y1="20.5" y2="20.5"/></g>`,
		"fallback": "nodo:silo",
	});
}

export default Component;
