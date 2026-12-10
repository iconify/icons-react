import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/v/vnmts-bar.css';
import '../../css/k/kmu6vebbo.css';
import '../../css/v/viarzs5ea.css';

const viewBox = {"width":640,"height":480};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="vnmts-bar"/><path class="kmu6vebbo"/><path class="viarzs5ea"/></g>`,
		"fallback": "flag:ga-4x3",
	});
}

export default Component;
