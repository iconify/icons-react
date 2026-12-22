import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/j/jhw2dgbli.css';
import '../../css/u/ux14bdtis.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="jhw2dgbli"/><path class="ux14bdtis"/></g>`,
		"fallback": "matita:brackets",
	});
}

export default Component;
