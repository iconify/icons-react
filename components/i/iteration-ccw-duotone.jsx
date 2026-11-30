import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/q/qgfkbzb5p.css';
import '../../css/r/rsak3cfbe.css';
import '../../css/g/gwnzmxb1a.css';
import '../../css/c/c4pmn2eue.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="qgfkbzb5p"/><path class="rsak3cfbe"/><path class="gwnzmxb1a"/><path class="c4pmn2eue"/></g>`,
		"fallback": "kineticons:iteration-ccw-duotone",
	});
}

export default Component;
