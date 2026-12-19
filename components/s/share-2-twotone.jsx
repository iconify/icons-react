import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/x9hxbko8q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="x9hxbko8q"/>`,
		"fallback": "fmicon:share-2-twotone",
	});
}

export default Component;
