import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/co7q4ab0q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="co7q4ab0q"/>`,
		"fallback": "qingicon:dataset",
	});
}

export default Component;
