import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/p/p55yq9y2n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="p55yq9y2n"/>`,
		"fallback": "qingicon:animation-right",
	});
}

export default Component;
