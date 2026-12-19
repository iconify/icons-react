import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xzaroxikq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="xzaroxikq"/>`,
		"fallback": "qingicon:user-4",
	});
}

export default Component;
