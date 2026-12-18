import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/a/arn2n2b-u.css';
import '../../css/b/bb6x8ebna.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="arn2n2b-u"/><path class="bb6x8ebna"/></g>`,
		"fallback": "biskit:heart-shine",
	});
}

export default Component;
