import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/t/tg4hk9b9w.css';
import '../../css/v/voplasb3h.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="tg4hk9b9w"/><path class="voplasb3h"/></g>`,
		"fallback": "nodo:set-square",
	});
}

export default Component;
