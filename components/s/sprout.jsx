import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/a/a0_9ycbwr.css';
import '../../css/b/b7dr28b0s.css';
import '../../css/u/udyjk172b.css';
import '../../css/b/bb-1twxyo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="a0_9ycbwr"/><path class="b7dr28b0s"/><path class="udyjk172b"/><path class="bb-1twxyo"/></g>`,
		"fallback": "biskit:sprout",
	});
}

export default Component;
