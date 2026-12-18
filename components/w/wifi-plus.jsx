import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/a/a96v8otex.css';
import '../../css/z/z8tj9jqel.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="a96v8otex"/><path class="z8tj9jqel"/></g>`,
		"fallback": "nodo:wifi-plus",
	});
}

export default Component;
