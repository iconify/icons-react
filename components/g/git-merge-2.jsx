import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/h/hoa5qk37k.css';
import '../../css/s/s0u7psldc.css';
import '../../css/e/e5v3e4b4n.css';
import '../../css/a/aj5ossb-i.css';
import '../../css/v/vi2qjpb_l.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="hoa5qk37k"/><path class="s0u7psldc"/><path class="e5v3e4b4n"/><path class="aj5ossb-i"/><path class="vi2qjpb_l"/></g>`,
		"fallback": "biskit:git-merge-2",
	});
}

export default Component;
