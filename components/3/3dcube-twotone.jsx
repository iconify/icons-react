import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/m/m0kgu3iqp.css';
import '../../css/l/ly7ht1y8m.css';
import '../../css/a/a-bw1ccpp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="m0kgu3iqp"/><path class="ly7ht1y8m"/><path class="a-bw1ccpp"/></g>`,
		"fallback": "fmicon:3dcube-twotone",
	});
}

export default Component;
