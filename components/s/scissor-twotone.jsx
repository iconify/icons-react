import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/h/heeb9jb5f.css';
import '../../css/l/lwbbgjbrd.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/y/y-tpoebrc.css';
import '../../css/z/zqgv8ybtd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="heeb9jb5f"/><path class="lwbbgjbrd"/><g class="n52mgrb1s"><path class="y-tpoebrc"/><path class="zqgv8ybtd"/></g></g>`,
		"fallback": "fmicon:scissor-twotone",
	});
}

export default Component;
