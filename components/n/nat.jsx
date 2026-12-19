import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/b/bdr_2dbox.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="bdr_2dbox"/>`,
		"fallback": "qingicon:nat",
	});
}

export default Component;
