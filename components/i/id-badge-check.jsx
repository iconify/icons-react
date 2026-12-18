import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/a/asuw9-t5i.css';
import '../../css/y/ytopibb5c.css';
import '../../css/s/snx9kubwx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="asuw9-t5i"/><circle class="ytopibb5c"/><path class="snx9kubwx"/></g>`,
		"fallback": "nodo:id-badge-check",
	});
}

export default Component;
