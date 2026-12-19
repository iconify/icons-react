import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/m/mc-61va2a.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="mc-61va2a"/>`,
		"fallback": "qingicon:switch-circle-to-close",
	});
}

export default Component;
