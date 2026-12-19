import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/b/bb_t7-yfz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="bb_t7-yfz"/>`,
		"fallback": "qingicon:mug-2",
	});
}

export default Component;
