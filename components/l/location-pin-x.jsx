import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/d/ddbnb8bla.css';
import '../../css/y/yukx6eb0d.css';
import '../../css/r/rzpg6dbgo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ddbnb8bla"/><circle class="yukx6eb0d"/><path class="rzpg6dbgo"/></g>`,
		"fallback": "nodo:location-pin-x",
	});
}

export default Component;
