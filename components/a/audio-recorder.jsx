import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cz4zk1-in.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="cz4zk1-in"/>`,
		"fallback": "qingicon:audio-recorder",
	});
}

export default Component;
