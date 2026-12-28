import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dw5x57bsw.css';
import '../../css/x/xftlnoylv.css';
import '../../css/h/hqoydia0l.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="dw5x57bsw"/><path class="xftlnoylv"/><path class="hqoydia0l"/>`,
		"fallback": "flag:tt-1x1",
	});
}

export default Component;
