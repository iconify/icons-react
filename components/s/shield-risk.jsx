import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/p/pq197bcbg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="pq197bcbg"/>`,
		"fallback": "qingicon:shield-risk",
	});
}

export default Component;
