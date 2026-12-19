import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/l/lcqq06_yc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="lcqq06_yc"/>`,
		"fallback": "qingicon:pillow",
	});
}

export default Component;
