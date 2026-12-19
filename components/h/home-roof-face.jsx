import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/ic4to1f3u.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ic4to1f3u"/>`,
		"fallback": "qingicon:home-roof-face",
	});
}

export default Component;
