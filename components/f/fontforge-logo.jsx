import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/fs31r2p4r.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="fs31r2p4r"/>`,
		"fallback": "kineticons:fontforge-logo",
	});
}

export default Component;
