import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/g/gl3k-w1lv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="gl3k-w1lv"/>`,
		"fallback": "qingicon:shape-chamfer-rectangle-left",
	});
}

export default Component;
