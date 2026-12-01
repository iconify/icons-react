import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/o/otj4wr99s.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="otj4wr99s"/>`,
		"fallback": "tabler:tags-chevron-right-filled",
	});
}

export default Component;
