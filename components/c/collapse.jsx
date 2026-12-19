import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/p/p_55i2g9q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="p_55i2g9q"/>`,
		"fallback": "qingicon:collapse",
	});
}

export default Component;
