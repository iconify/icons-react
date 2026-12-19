import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jvssska7q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="jvssska7q"/>`,
		"fallback": "qingicon:circle-dashed-arrow-up",
	});
}

export default Component;
