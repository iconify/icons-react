import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/k/k337cmhlp.css';
import '../../css/r/rh3-qmjro.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="k337cmhlp"/><path class="rh3-qmjro"/>`,
		"fallback": "flag:dk-1x1",
	});
}

export default Component;
