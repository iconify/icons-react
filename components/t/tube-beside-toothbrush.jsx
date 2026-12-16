import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/fpds9sb-v.css';

const viewBox = {"width":15,"height":15};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="fpds9sb-v"/>`,
		"fallback": "pinhead:tube-beside-toothbrush",
	});
}

export default Component;
