import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/l/lp4jg3kxk.css';
import '../../css/a/atmisihhj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="lp4jg3kxk"/><path class="atmisihhj"/></g>`,
		"fallback": "biskit:messages-2",
	});
}

export default Component;
