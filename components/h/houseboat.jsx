import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/w/wz8jvdb5b.css';
import '../../css/u/u-y4ircwe.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="wz8jvdb5b"/><path class="u-y4ircwe"/><line x1="17.75" x2="17.75" y1="15" y2="12"/></g>`,
		"fallback": "nodo:houseboat",
	});
}

export default Component;
