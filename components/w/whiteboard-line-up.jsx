import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/p/pcg0_nb3n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="pcg0_nb3n"/>`,
		"fallback": "qingicon:whiteboard-line-up",
	});
}

export default Component;
