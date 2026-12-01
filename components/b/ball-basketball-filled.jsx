import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/yvezzxbbi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="yvezzxbbi"/>`,
		"fallback": "tabler:ball-basketball-filled",
	});
}

export default Component;
