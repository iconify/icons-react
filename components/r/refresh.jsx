import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/n/nuincccey.css';
import '../../css/q/qhzwx-a_p.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="nuincccey"/><path class="qhzwx-a_p"/></g>`,
		"fallback": "biskit:refresh",
	});
}

export default Component;
