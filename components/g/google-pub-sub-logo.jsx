import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/m/mno6fy0-l.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="mno6fy0-l"/>`,
		"fallback": "kineticons:google-pub-sub-logo",
	});
}

export default Component;
