import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/w/wehtcbbpx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="wehtcbbpx"/>`,
		"fallback": "qingicon:expand-chevrons-line-horiz",
	});
}

export default Component;
