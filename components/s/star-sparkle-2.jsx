import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xzo2hfboc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="xzo2hfboc"/>`,
		"fallback": "qingicon:star-sparkle-2",
	});
}

export default Component;
