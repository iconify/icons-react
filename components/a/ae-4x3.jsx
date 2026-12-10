import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/l/l7p60cbeu.css';
import '../../css/v/v18c9fbau.css';
import '../../css/r/r38kscbse.css';
import '../../css/w/wpk2fcbwj.css';

const viewBox = {"width":640,"height":480};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="l7p60cbeu"/><path class="v18c9fbau"/><path class="r38kscbse"/><path class="wpk2fcbwj"/>`,
		"fallback": "flag:ae-4x3",
	});
}

export default Component;
