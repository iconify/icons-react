import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/i1yu3vbmt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="i1yu3vbmt"/>`,
		"fallback": "fmicon:thorchain-rune",
	});
}

export default Component;
