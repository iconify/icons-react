import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/a/a_9asg1zx.css';
import '../../css/d/dtpp0mbeu.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="a_9asg1zx"/><path class="dtpp0mbeu"/>`,
		"fallback": "flag:so-1x1",
	});
}

export default Component;
