import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/k/kuxu9jt3u.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="kuxu9jt3u"/>`,
		"fallback": "qingicon:square-diamond",
	});
}

export default Component;
