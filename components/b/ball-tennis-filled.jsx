import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/v/voex1m4qs.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="voex1m4qs"/>`,
		"fallback": "tabler:ball-tennis-filled",
	});
}

export default Component;
