import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jey_gobgs.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="jey_gobgs"/>`,
		"fallback": "kineticons:new-relic-logo",
	});
}

export default Component;
