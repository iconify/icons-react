import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/p/pvur016yx.css';

const viewBox = {"width":15,"height":15};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="pvur016yx"/>`,
		"fallback": "pinhead:yin-yang",
	});
}

export default Component;
