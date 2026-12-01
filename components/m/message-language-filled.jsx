import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/r/rs1ny-wus.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="rs1ny-wus"/>`,
		"fallback": "tabler:message-language-filled",
	});
}

export default Component;
