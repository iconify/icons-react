import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/w/wve3ggbyb.css';
import '../../css/n/nz84u-b6z.css';
import '../../css/g/gdep8sb6h.css';
import '../../css/f/f4ey3jnih.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="wve3ggbyb"/><path class="nz84u-b6z"/></g><path class="gdep8sb6h"/><path class="f4ey3jnih"/></g>`,
		"fallback": "fmicon:folder-cloud-duotone",
	});
}

export default Component;
