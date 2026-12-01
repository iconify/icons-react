import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/o/opfbuze0s.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="opfbuze0s"/>`,
		"fallback": "tabler:mood-surprised-filled",
	});
}

export default Component;
