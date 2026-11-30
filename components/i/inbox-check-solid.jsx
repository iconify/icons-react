import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/w/wa_05fb6l.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="wa_05fb6l"/>`,
		"fallback": "iconaut:inbox-check-solid",
	});
}

export default Component;
