import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/w/wtihwsa_l.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="wtihwsa_l"/>`,
		"fallback": "vadivam:circle-small-off",
	});
}

export default Component;
