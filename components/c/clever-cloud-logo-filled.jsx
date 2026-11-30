import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/m/msktfstoj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="msktfstoj"/>`,
		"fallback": "kineticons:clever-cloud-logo-filled",
	});
}

export default Component;
