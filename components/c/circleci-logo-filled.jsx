import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/r/rrxvlgbsh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="rrxvlgbsh"/>`,
		"fallback": "kineticons:circleci-logo-filled",
	});
}

export default Component;
