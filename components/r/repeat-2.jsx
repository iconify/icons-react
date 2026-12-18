import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/y/yictbac2q.css';
import '../../css/k/kx9cb-w-s.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="yictbac2q"/><path class="kx9cb-w-s"/></g>`,
		"fallback": "biskit:repeat-2",
	});
}

export default Component;
