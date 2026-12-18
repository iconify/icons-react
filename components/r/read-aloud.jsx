import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/s/sfyjdg7nq.css';
import '../../css/f/fjjtnn60r.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="sfyjdg7nq"/><line x1="4.75" x2="10.25" y1="14.5" y2="14.5"/><path class="fjjtnn60r"/></g>`,
		"fallback": "nodo:read-aloud",
	});
}

export default Component;
