import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/p/pt5m-8bgg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="pt5m-8bgg"/>`,
		"fallback": "biskit:double-chevron-left",
	});
}

export default Component;
