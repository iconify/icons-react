import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/m/m0kgu3iqp.css';
import '../../css/f/f-b11bs3n.css';
import '../../css/l/lrj14zynt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="m0kgu3iqp"/><path class="f-b11bs3n"/><path class="lrj14zynt"/></g>`,
		"fallback": "fmicon:3dcube",
	});
}

export default Component;
