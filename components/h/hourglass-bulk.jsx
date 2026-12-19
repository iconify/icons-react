import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/m/mooopbclp.css';
import '../../css/i/iar8hdcel.css';
import '../../css/w/wysr42b8y.css';
import '../../css/z/zfhvl7bwy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="mooopbclp"/><path class="iar8hdcel"/><path class="wysr42b8y"/><path class="zfhvl7bwy"/></g>`,
		"fallback": "fmicon:hourglass-bulk",
	});
}

export default Component;
