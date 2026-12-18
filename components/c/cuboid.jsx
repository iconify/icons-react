import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/b/bzpp1fb8n.css';
import '../../css/s/s05m-dbpq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="bzpp1fb8n"/><path class="s05m-dbpq"/></g>`,
		"fallback": "nodo:cuboid",
	});
}

export default Component;
