import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/u/uq0n40bvi.css';
import '../../css/x/xoskd8xzw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="uq0n40bvi"/><path class="xoskd8xzw"/></g>`,
		"fallback": "fmicon:mirror-twotone",
	});
}

export default Component;
