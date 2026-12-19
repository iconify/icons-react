import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/p/pi1vf91bm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="pi1vf91bm"/>`,
		"fallback": "qingicon:shape-parallelogram-right",
	});
}

export default Component;
