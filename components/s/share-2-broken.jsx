import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hgueu7d7h.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="hgueu7d7h"/>`,
		"fallback": "fmicon:share-2-broken",
	});
}

export default Component;
