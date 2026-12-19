import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/q/qqr19_ofo.css';
import '../../css/o/o43mluv1b.css';
import '../../css/r/rsrhfac5n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="qqr19_ofo"/><path class="o43mluv1b"/><path class="rsrhfac5n"/></g>`,
		"fallback": "fmicon:flash-slash",
	});
}

export default Component;
