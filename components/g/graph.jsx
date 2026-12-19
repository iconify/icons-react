import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/i/izfjl4env.css';
import '../../css/o/oprq-4bhq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="izfjl4env"/><path class="oprq-4bhq"/></g>`,
		"fallback": "fmicon:graph",
	});
}

export default Component;
