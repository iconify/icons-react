import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/p/psikgb40q.css';
import '../../css/s/s0f29j-sd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="psikgb40q"/><path class="s0f29j-sd"/>`,
		"fallback": "pikaicons:truck-duo-stroke",
	});
}

export default Component;
