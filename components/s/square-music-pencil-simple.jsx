import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/q/qd1w1ccjq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="qd1w1ccjq"/>`,
		"fallback": "qingicon:square-music-pencil-simple",
	});
}

export default Component;
