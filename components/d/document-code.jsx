import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/u/uu17dac9b.css';
import '../../css/u/ur4hvhm8g.css';
import '../../css/q/qm0b66zpp.css';
import '../../css/c/cfufiogog.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="uu17dac9b"/><path class="ur4hvhm8g"/><path class="qm0b66zpp"/><path class="cfufiogog"/></g>`,
		"fallback": "fmicon:document-code",
	});
}

export default Component;
