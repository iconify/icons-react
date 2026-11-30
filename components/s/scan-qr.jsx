import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/g/g2094488c.css';
import '../../css/b/b97q3omiz.css';
import '../../css/h/h1lmb0s_s.css';
import '../../css/w/wukqk9rml.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><mask id="SVGhJ1rjezS" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="g2094488c"/></mask></defs><path transform="translate(-.664 -.664)scale(1.083)" class="b97q3omiz"/><g mask="url(#SVGhJ1rjezS)" transform="translate(-.664 -.664)scale(1.083)"><path class="h1lmb0s_s"/></g><path transform="translate(-.664 -.664)scale(1.083)" class="wukqk9rml"/></g>`,
		"fallback": "kubai-duotone:scan-qr",
	});
}

export default Component;
