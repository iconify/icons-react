import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/s/s-3azv0pr.css';
import '../../css/l/li0fbod9v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="s-3azv0pr"/><path class="li0fbod9v"/></g>`,
		"fallback": "fmicon:arrow-circle-right-broken",
	});
}

export default Component;
