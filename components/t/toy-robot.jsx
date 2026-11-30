import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/k/kv7_0ccok.css';
import '../../css/i/i0lm5ibor.css';
import '../../css/j/jgasfqslo.css';
import '../../css/p/pn-5wpq0s.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><mask id="SVGHgmzDdZl" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="kv7_0ccok"/></mask></defs><g mask="url(#SVGHgmzDdZl)" transform="translate(-.664 -.664)scale(1.083)"><path class="i0lm5ibor"/></g><path transform="translate(-.664 -.664)scale(1.083)" class="jgasfqslo"/><path transform="translate(-.664 -.664)scale(1.083)" class="pn-5wpq0s"/></g>`,
		"fallback": "kubai-duotone:toy-robot",
	});
}

export default Component;
