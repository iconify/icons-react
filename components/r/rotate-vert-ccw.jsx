import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/l/lraa-9bvs.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="lraa-9bvs"/>`,
		"fallback": "qingicon:rotate-vert-ccw",
	});
}

export default Component;
