import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/zkp7549zq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="zkp7549zq"/>`,
		"fallback": "qingicon:arrow-split-left",
	});
}

export default Component;
