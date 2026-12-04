import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/ycbe8bbml.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ycbe8bbml"/>`,
		"fallback": "thesvg-color:sumup",
	});
}

export default Component;
