import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dhhr_f2gu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="dhhr_f2gu"/>`,
		"fallback": "kineticons:prek-logo-filled",
	});
}

export default Component;
