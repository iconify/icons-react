import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/n/n97d7xeyd.css';
import '../../css/f/fpzlt2bce.css';
import '../../css/e/et7zqubme.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="n97d7xeyd"/><path class="fpzlt2bce"/><path class="et7zqubme"/></g>`,
		"fallback": "biskit:call-redirect",
	});
}

export default Component;
