import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/h/h1bzvdbmx.css';
import '../../css/t/tq6-2rbvd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="h1bzvdbmx"/><path class="tq6-2rbvd"/></g>`,
		"fallback": "nodo:rss",
	});
}

export default Component;
