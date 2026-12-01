import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/yqi4z0t2n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="yqi4z0t2n"/>`,
		"fallback": "tabler:tags-chevron-left-filled",
	});
}

export default Component;
