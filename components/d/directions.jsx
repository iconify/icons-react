import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/c/c6_edfw1p.css';
import '../../css/b/brhdg25my.css';
import '../../css/n/nx9xspb6t.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path transform="translate(-.664 -.664)scale(1.083)" class="c6_edfw1p"/><path transform="translate(-.664 -.664)scale(1.083)" class="brhdg25my"/><path transform="translate(-.664 -.664)scale(1.083)" class="nx9xspb6t"/></g>`,
		"fallback": "kubai-duotone:directions",
	});
}

export default Component;
