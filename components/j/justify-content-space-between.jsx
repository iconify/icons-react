import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/w/wphur-10f.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="wphur-10f"/>`,
		"fallback": "qingicon:justify-content-space-between",
	});
}

export default Component;
