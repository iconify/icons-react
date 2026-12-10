import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dgc24dtqk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="dgc24dtqk"/>`,
		"fallback": "tabler:robot-user",
	});
}

export default Component;
