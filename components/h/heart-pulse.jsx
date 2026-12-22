import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/u/uvv4n9ugy.css';
import '../../css/y/ysuadvbnf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="uvv4n9ugy"/><path class="ysuadvbnf"/></g>`,
		"fallback": "matita:heart-pulse",
	});
}

export default Component;
