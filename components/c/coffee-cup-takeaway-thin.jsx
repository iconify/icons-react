import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/g/gvo4enbgh.css';

const viewBox = {"width":256,"height":256};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="gvo4enbgh"/>`,
		"fallback": "pullo:coffee-cup-takeaway-thin",
	});
}

export default Component;
