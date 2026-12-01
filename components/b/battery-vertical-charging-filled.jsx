import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/a/a7tfzyq_g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="a7tfzyq_g"/>`,
		"fallback": "tabler:battery-vertical-charging-filled",
	});
}

export default Component;
