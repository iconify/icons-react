import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/l/lew0lm1iv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="lew0lm1iv"/>`,
		"fallback": "qingicon:pushpin-off",
	});
}

export default Component;
