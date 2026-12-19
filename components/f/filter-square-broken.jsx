import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/q/q81ei661r.css';
import '../../css/p/pug7i9but.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="q81ei661r"/><path class="pug7i9but"/></g>`,
		"fallback": "fmicon:filter-square-broken",
	});
}

export default Component;
