import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/w/wfg_i1bbc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="wfg_i1bbc"/>`,
		"fallback": "vadivam:book",
	});
}

export default Component;
