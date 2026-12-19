import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/a/a33-kh-7z.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="a33-kh-7z"/>`,
		"fallback": "fmicon:record-broken",
	});
}

export default Component;
