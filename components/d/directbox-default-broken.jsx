import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/u/uz25wwrpu.css';
import '../../css/e/efy-tglum.css';
import '../../css/g/gpbq6hvcw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="uz25wwrpu"/><path class="efy-tglum"/><path class="gpbq6hvcw"/></g>`,
		"fallback": "fmicon:directbox-default-broken",
	});
}

export default Component;
