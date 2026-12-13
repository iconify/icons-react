import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jwvjl17nz.css';
import '../../css/j/j7auhjbxg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="jwvjl17nz secondary"/><path class="j7auhjbxg primary"/>`,
		"fallback": "iconaut:webflow-duo",
	});
}

export default Component;
