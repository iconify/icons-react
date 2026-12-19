import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/zze1xvxcj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="zze1xvxcj"/>`,
		"fallback": "qingicon:hexagon-more",
	});
}

export default Component;
