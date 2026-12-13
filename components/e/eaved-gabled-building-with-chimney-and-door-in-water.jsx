import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/ng_dnybqj.css';

const viewBox = {"width":15,"height":15};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ng_dnybqj"/>`,
		"fallback": "pinhead:eaved-gabled-building-with-chimney-and-door-in-water",
	});
}

export default Component;
