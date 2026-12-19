import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/b/bepcpjbpd.css';
import '../../css/a/a-p2g-tba.css';
import '../../css/v/vuqiugxrs.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="bepcpjbpd"/><path class="a-p2g-tba"/><path class="vuqiugxrs"/></g>`,
		"fallback": "fmicon:chart-2-broken",
	});
}

export default Component;
