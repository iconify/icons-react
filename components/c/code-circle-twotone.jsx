import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/n/n2kdjwbmp.css';
import '../../css/k/kmylxprwg.css';
import '../../css/e/ey-iqibqg.css';
import '../../css/i/i-96oub3y.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="n2kdjwbmp"/><path class="kmylxprwg"/><path class="ey-iqibqg"/><path class="i-96oub3y"/></g>`,
		"fallback": "fmicon:code-circle-twotone",
	});
}

export default Component;
