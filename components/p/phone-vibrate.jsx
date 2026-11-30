import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/b/b264-bbmi.css';
import '../../css/b/b3d3lnb6q.css';
import '../../css/h/hig1ljbsf.css';
import '../../css/e/ef8pjjv1k.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="b264-bbmi"/><path class="b3d3lnb6q"/><path class="hig1ljbsf"/><path class="ef8pjjv1k"/></g>`,
		"fallback": "kubai-duotone:phone-vibrate",
	});
}

export default Component;
