import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/u/uk_3u8b2a.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="uk_3u8b2a"/>`,
		"fallback": "qingicon:shape-pyramid",
	});
}

export default Component;
