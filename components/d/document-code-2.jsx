import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/q/qtcxjhbhr.css';
import '../../css/u/ur4hvhm8g.css';
import '../../css/d/dl0bu9nib.css';
import '../../css/q/qgjpx4bic.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="qtcxjhbhr"/><path class="ur4hvhm8g"/><path class="dl0bu9nib"/><path class="qgjpx4bic"/></g>`,
		"fallback": "fmicon:document-code-2",
	});
}

export default Component;
