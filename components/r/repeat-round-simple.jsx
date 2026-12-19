import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/v/vfbm4_b2y.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="vfbm4_b2y"/>`,
		"fallback": "qingicon:repeat-round-simple",
	});
}

export default Component;
