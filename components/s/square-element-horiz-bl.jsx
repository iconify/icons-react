import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/o/o54zdk8ie.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="o54zdk8ie"/>`,
		"fallback": "qingicon:square-element-horiz-bl",
	});
}

export default Component;
