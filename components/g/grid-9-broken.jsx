import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/d/dxon-mtqm.css';
import '../../css/p/p9wh8qbzz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="dxon-mtqm"/><path class="p9wh8qbzz"/></g>`,
		"fallback": "fmicon:grid-9-broken",
	});
}

export default Component;
