import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/znwwhbb-d.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="znwwhbb-d"/>`,
		"fallback": "qingicon:circle-image-big-arrow-right",
	});
}

export default Component;
