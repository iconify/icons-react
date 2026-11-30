import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/f/fs8_-1bad.css';
import '../../css/j/j9txq5b8q.css';
import '../../css/v/vt_55g9-w.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="fs8_-1bad"/><path class="j9txq5b8q"/><path class="vt_55g9-w"/></g>`,
		"fallback": "kubai-duotone:volume-x",
	});
}

export default Component;
