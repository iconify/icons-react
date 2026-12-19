import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/r/ra7xsqbju.css';
import '../../css/v/v3rbmqb6i.css';
import '../../css/o/onbg27h9p.css';
import '../../css/d/doqmoib-i.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="ra7xsqbju"/><path class="v3rbmqb6i"/><path class="onbg27h9p"/><path class="doqmoib-i"/></g>`,
		"fallback": "fmicon:bill-outline",
	});
}

export default Component;
