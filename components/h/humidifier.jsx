import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/t/t-fxrgrty.css';
import '../../css/q/q3_dlej5s.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="t-fxrgrty"/><path class="q3_dlej5s"/></g>`,
		"fallback": "nodo:humidifier",
	});
}

export default Component;
