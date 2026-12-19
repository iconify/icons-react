import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/j/jdz-1nwwa.css';
import '../../css/u/u-ohdfa1t.css';
import '../../css/t/th86gdnil.css';
import '../../css/l/l7-uh0b2c.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="jdz-1nwwa"/><path class="u-ohdfa1t"/><path class="th86gdnil"/><path class="l7-uh0b2c"/></g>`,
		"fallback": "fmicon:windows",
	});
}

export default Component;
