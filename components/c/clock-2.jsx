import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/y/yborswh7o.css';
import '../../css/r/r18-43c8c.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="yborswh7o"/><path class="r18-43c8c"/></g>`,
		"fallback": "biskit:clock-2",
	});
}

export default Component;
