import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/p/pn1hbltyw.css';
import '../../css/q/qagc1qa8v.css';
import '../../css/z/zvnztgbki.css';
import '../../css/y/ytnc43byx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="pn1hbltyw"/><path class="qagc1qa8v"/><path class="pn1hbltyw"/><path class="zvnztgbki"/><path class="ytnc43byx"/></g>`,
		"fallback": "kineticons:copy-x-duotone",
	});
}

export default Component;
