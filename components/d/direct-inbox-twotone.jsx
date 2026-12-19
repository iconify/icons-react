import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/l/l__5p_b8i.css';
import '../../css/j/j5535tb8b.css';
import '../../css/f/fm8k9sbta.css';
import '../../css/c/c0dc5t58l.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><g class="n52mgrb1s"><path class="l__5p_b8i"/><path class="j5535tb8b"/></g><path class="fm8k9sbta"/><path class="c0dc5t58l"/></g>`,
		"fallback": "fmicon:direct-inbox-twotone",
	});
}

export default Component;
