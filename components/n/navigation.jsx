import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/w/wsna3u8gq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="wsna3u8gq"/>`,
		"fallback": "kubai-line:navigation",
	});
}

export default Component;
