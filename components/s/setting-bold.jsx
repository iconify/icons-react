import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/p/pcoi37b9z.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="pcoi37b9z"/>`,
		"fallback": "fmicon:setting-bold",
	});
}

export default Component;
