import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/b/bbcm-4bbs.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="bbcm-4bbs"/>`,
		"fallback": "tabler:message-reply-filled",
	});
}

export default Component;
