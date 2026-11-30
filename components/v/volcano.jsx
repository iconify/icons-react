import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/w/w27z32btz.css';
import '../../css/f/fqog1j7os.css';
import '../../css/q/q9qrs6bit.css';
import '../../css/t/tu2u8s3uf.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><clipPath id="SVGHzhlfc0k" clipPathUnits="userSpaceOnUse"><path class="w27z32btz"/></clipPath></defs><path class="fqog1j7os"/><g clip-path="url(#SVGHzhlfc0k)"><path class="q9qrs6bit"/></g><path class="tu2u8s3uf"/></g>`,
		"fallback": "kubai-duotone:volcano",
	});
}

export default Component;
