import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/a/a0gc7bbxk.css';
import '../../css/z/zxsjfghij.css';
import '../../css/s/skh1tabcf.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><mask id="SVGsAJlMefD" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="a0gc7bbxk"/></mask></defs><g mask="url(#SVGsAJlMefD)"><path class="zxsjfghij"/></g><path class="skh1tabcf"/></g>`,
		"fallback": "kubai-duotone:nail",
	});
}

export default Component;
