import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/n/npwo1wxid.css';
import '../../css/w/w87h3qw8j.css';
import '../../css/d/d0q4qccds.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="npwo1wxid"/><path class="w87h3qw8j"/><path class="d0q4qccds"/></g>`,
		"fallback": "nodo:upscale",
	});
}

export default Component;
