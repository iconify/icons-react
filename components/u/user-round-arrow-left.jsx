import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/p/pru33fg3l.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="pru33fg3l"/>`,
		"fallback": "vadivam:user-round-arrow-left",
	});
}

export default Component;
