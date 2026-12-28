import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tm89vymzm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="tm89vymzm"/>`,
		"fallback": "vadivam:square-arrow-up-right-exit",
	});
}

export default Component;
