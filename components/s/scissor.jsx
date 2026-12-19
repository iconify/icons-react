import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/h/heeb9jb5f.css';
import '../../css/l/lwbbgjbrd.css';
import '../../css/y/y-tpoebrc.css';
import '../../css/w/w7ni_rbnw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="heeb9jb5f"/><path class="lwbbgjbrd"/><path class="y-tpoebrc"/><path class="w7ni_rbnw"/></g>`,
		"fallback": "fmicon:scissor",
	});
}

export default Component;
