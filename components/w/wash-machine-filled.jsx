import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hn99avb1t.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="hn99avb1t"/>`,
		"fallback": "tabler:wash-machine-filled",
	});
}

export default Component;
