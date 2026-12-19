import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/t/t4skuyb2d.css';
import '../../css/g/gq1jjnbrf.css';
import '../../css/b/b32-7gc-r.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="t4skuyb2d"/><path class="gq1jjnbrf"/><path class="b32-7gc-r"/></g>`,
		"fallback": "fmicon:award",
	});
}

export default Component;
