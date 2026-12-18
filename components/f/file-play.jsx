import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/a/avyamnv9s.css';
import '../../css/x/x4-j1h2yw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="avyamnv9s"/><path class="x4-j1h2yw"/></g>`,
		"fallback": "nodo:file-play",
	});
}

export default Component;
