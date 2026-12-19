import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/n/nq68so-dn.css';
import '../../css/k/k4-wqvb9d.css';
import '../../css/d/dprfvbcqq.css';
import '../../css/y/ys9pn8ams.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="nq68so-dn"/><path class="k4-wqvb9d"/><path class="dprfvbcqq"/><path class="ys9pn8ams"/></g>`,
		"fallback": "fmicon:document-filter",
	});
}

export default Component;
