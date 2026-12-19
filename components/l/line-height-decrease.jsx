import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/fikc_shle.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="fikc_shle"/>`,
		"fallback": "qingicon:line-height-decrease",
	});
}

export default Component;
