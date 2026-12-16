import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/r/rcg7t7bpb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="rcg7t7bpb"/>`,
		"fallback": "meteor-icons:expand",
	});
}

export default Component;
