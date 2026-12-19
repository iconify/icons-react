import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/p/p9lnuw1-z.css';
import '../../css/l/l1vybdc3l.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="p9lnuw1-z"/><path class="l1vybdc3l"/></g>`,
		"fallback": "fmicon:weight",
	});
}

export default Component;
