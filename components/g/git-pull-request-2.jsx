import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/p/p6wrr3byh.css';
import '../../css/z/zmhvp7uno.css';
import '../../css/h/hoa5qk37k.css';
import '../../css/e/e5v3e4b4n.css';
import '../../css/a/aj5ossb-i.css';
import '../../css/u/ukbr30wne.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="p6wrr3byh"/><path class="zmhvp7uno"/><path class="hoa5qk37k"/><path class="e5v3e4b4n"/><path class="aj5ossb-i"/><path class="ukbr30wne"/></g>`,
		"fallback": "biskit:git-pull-request-2",
	});
}

export default Component;
