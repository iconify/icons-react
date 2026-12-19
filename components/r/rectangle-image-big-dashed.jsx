import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/yh4et_x1g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="yh4et_x1g"/>`,
		"fallback": "qingicon:rectangle-image-big-dashed",
	});
}

export default Component;
