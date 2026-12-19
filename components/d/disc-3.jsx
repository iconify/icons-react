import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/g/gz0mm751c.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="gz0mm751c"/>`,
		"fallback": "qingicon:disc-3",
	});
}

export default Component;
