import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/y/yw_uihx2g.css';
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
		"content": `<g class="hntgybcog"><path class="yw_uihx2g"/><path class="z14i86b7b"/><path class="l6unsxbdf"/></g>`,
		"fallback": "fmicon:rotate-left",
	});
}

export default Component;
