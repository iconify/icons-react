import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/m/mgnz_ntng.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="mgnz_ntng"/>`,
		"fallback": "cbi:nano-xno",
	});
}

export default Component;
