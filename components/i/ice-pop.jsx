import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/i/i-_typ40r.css';
import '../../css/b/b5u_41h_y.css';
import '../../css/k/k21k0ly4z.css';
import '../../css/x/xziqilbhp.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><clipPath id="SVGais1DZFr" clipPathUnits="userSpaceOnUse"><path class="i-_typ40r"/></clipPath></defs><path class="b5u_41h_y"/><g clip-path="url(#SVGais1DZFr)"><path class="k21k0ly4z"/></g><path class="xziqilbhp"/></g>`,
		"fallback": "kubai-duotone:ice-pop",
	});
}

export default Component;
