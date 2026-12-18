import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/b/b-yq5ht-o.css';
import '../../css/v/v0yfvubhr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="b-yq5ht-o"/><circle class="v0yfvubhr"/><line x1="3" x2="21" y1="3" y2="21"/></g>`,
		"fallback": "nodo:cast-off",
	});
}

export default Component;
