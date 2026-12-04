import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/g/g0tkmub1a.css';
import '../../css/q/qeo54vioc.css';

const viewBox = {"width":128,"height":128};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="g0tkmub1a"/><path class="qeo54vioc"/>`,
		"fallback": "devicon:googleanalytics",
	});
}

export default Component;
