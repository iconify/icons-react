import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nzv84cccv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="nzv84cccv"/>`,
		"fallback": "tabler:skull-filled",
	});
}

export default Component;
