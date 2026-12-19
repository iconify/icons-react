import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/u/ure88zb4t.css';
import '../../css/d/dy1-jcc9f.css';
import '../../css/u/u-5gsgb7d.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ure88zb4t"/><path class="dy1-jcc9f"/><path class="u-5gsgb7d"/></g>`,
		"fallback": "fmicon:award-twotone",
	});
}

export default Component;
