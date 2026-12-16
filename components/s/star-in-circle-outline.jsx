import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/r/rgsjx9bwq.css';

const viewBox = {"width":15,"height":15};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="rgsjx9bwq"/>`,
		"fallback": "pinhead:star-in-circle-outline",
	});
}

export default Component;
