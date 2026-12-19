import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hh5f03bvx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="hh5f03bvx"/>`,
		"fallback": "qingicon:shield-user",
	});
}

export default Component;
