import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hh7yzbb0a.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="hh7yzbb0a"/>`,
		"fallback": "qingicon:arrow-up-down",
	});
}

export default Component;
