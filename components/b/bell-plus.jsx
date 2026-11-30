import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/s/s7vkn0d0n.css';
import '../../css/b/bdtdbs0wn.css';
import '../../css/c/cjpp4hdik.css';
import '../../css/t/tu2u8s3uf.css';
import '../../css/f/f5_j0jbpm.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><mask id="SVGIJkXyIsB" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="s7vkn0d0n"/></mask><mask id="SVGPKFzXcRl" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="bdtdbs0wn"/></mask></defs><g mask="url(#SVGPKFzXcRl)" transform="translate(-.664 -.664)scale(1.083)"><g mask="url(#SVGIJkXyIsB)"><path class="cjpp4hdik"/></g></g><g mask="url(#SVGIJkXyIsB)" transform="translate(-.664 -.664)scale(1.083)"><path class="tu2u8s3uf"/></g><path transform="translate(-.664 -.664)scale(1.083)" class="f5_j0jbpm"/></g>`,
		"fallback": "kubai-duotone:bell-plus",
	});
}

export default Component;
