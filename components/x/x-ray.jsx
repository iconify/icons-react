import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jx0p4fbya.css';
import '../../css/i/i1pfy69wc.css';
import '../../css/p/p-r-ng-lg.css';
import '../../css/d/dutifs6nw.css';
import '../../css/z/z544yj0jp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="jx0p4fbya"><path class="i1pfy69wc"/><path class="p-r-ng-lg"/><path class="dutifs6nw"/><path class="z544yj0jp"/></g>`,
		"fallback": "hugeicons:x-ray",
	});
}

export default Component;
