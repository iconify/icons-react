import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/s9nmekbvz.css';
import '../../css/m/mpgrsdwrf.css';
import '../../css/d/dk4za7bzt.css';
import '../../css/d/dy91ecckd.css';
import '../../css/d/dil3lab-i.css';
import '../../css/b/blvsadcwh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="s9nmekbvz"><path class="mpgrsdwrf wm-deco"/><path class="dk4za7bzt wm-deco"/><path class="dy91ecckd wm-k"/><path class="dil3lab-i wm-a"/><path class="blvsadcwh wm-a"/></g>`,
		"fallback": "withicons:hot-dog-blueprint",
	});
}

export default Component;
