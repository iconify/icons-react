import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nk9khmbaf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="nk9khmbaf"/>`,
		"fallback": "tabler:file-alert-filled",
	});
}

export default Component;
