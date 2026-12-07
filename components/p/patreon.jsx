import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/v/v6f3_b5_m.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="v6f3_b5_m"/>`,
		"fallback": "reicon:patreon",
	});
}

export default Component;
