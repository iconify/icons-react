import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/v/vx5mkopus.css';
import '../../css/g/gbvytc98g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="vx5mkopus"/><path class="gbvytc98g"/></g>`,
		"fallback": "nodo:arrow-wave-left",
	});
}

export default Component;
