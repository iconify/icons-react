import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/smpmel8wz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="smpmel8wz"/>`,
		"fallback": "vadivam:app-window-mac-minus",
	});
}

export default Component;
