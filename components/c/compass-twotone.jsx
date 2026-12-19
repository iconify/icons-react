import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/d/dlkt7j5jj.css';
import '../../css/a/a77icacag.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="dlkt7j5jj"/><path class="a77icacag"/></g>`,
		"fallback": "fmicon:compass-twotone",
	});
}

export default Component;
