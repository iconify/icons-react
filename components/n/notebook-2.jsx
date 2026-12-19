import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jf4zw8t1d.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="jf4zw8t1d"/>`,
		"fallback": "qingicon:notebook-2",
	});
}

export default Component;
