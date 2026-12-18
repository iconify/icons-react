import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jbyletblp.css';
import '../../css/z/zuidq1g3q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="jbyletblp"/><path class="zuidq1g3q"/>`,
		"fallback": "pikaicons:copy-duo-stroke",
	});
}

export default Component;
