import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/q/qtcxjhbhr.css';
import '../../css/d/dsp5x4bdt.css';
import '../../css/b/bouwfs-9k.css';
import '../../css/w/w7x39ibnn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="qtcxjhbhr"/><path class="dsp5x4bdt"/><path class="bouwfs-9k"/><path class="w7x39ibnn"/></g>`,
		"fallback": "fmicon:document-code-2-twotone",
	});
}

export default Component;
