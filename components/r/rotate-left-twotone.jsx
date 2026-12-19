import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/s/s_dfghn5w.css';
import '../../css/z/z14i86b7b.css';
import '../../css/l/l6unsxbdf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="s_dfghn5w"/><path class="z14i86b7b"/><path class="l6unsxbdf"/></g>`,
		"fallback": "fmicon:rotate-left-twotone",
	});
}

export default Component;
