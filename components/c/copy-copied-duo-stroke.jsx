import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jbyletblp.css';
import '../../css/b/bcrla3iho.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="jbyletblp"/><path class="bcrla3iho"/>`,
		"fallback": "pikaicons:copy-copied-duo-stroke",
	});
}

export default Component;
