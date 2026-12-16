import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/m/m7od_cb6l.css';

const viewBox = {"width":15,"height":15};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="m7od_cb6l"/>`,
		"fallback": "pinhead:coughing-face-with-spittle-in-circle",
	});
}

export default Component;
