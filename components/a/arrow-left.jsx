import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/l/lqceiab-d.css';
import '../../css/b/b9xy72brw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="lqceiab-d"/><path class="b9xy72brw"/></g>`,
		"fallback": "biskit:arrow-left",
	});
}

export default Component;
