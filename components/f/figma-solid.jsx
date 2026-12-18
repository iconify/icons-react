import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/v/vukjfvbdl.css';
import '../../css/v/vquihnb0p.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="vukjfvbdl"/><path class="vquihnb0p"/>`,
		"fallback": "pikaicons:figma-solid",
	});
}

export default Component;
