import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hpgl-obuw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="hpgl-obuw"/>`,
		"fallback": "qingicon:album-disc",
	});
}

export default Component;
