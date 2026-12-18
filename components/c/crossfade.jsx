import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/n/n70snbb2l.css';
import '../../css/g/go7fox86l.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="n70snbb2l"/><path class="go7fox86l"/></g>`,
		"fallback": "nodo:crossfade",
	});
}

export default Component;
