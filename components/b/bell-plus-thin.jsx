import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dyktd2-kb.css';

const viewBox = {"width":256,"height":256};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="dyktd2-kb"/>`,
		"fallback": "pullo:bell-plus-thin",
	});
}

export default Component;
