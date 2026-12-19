import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/l/lrrigck8e.css';
import '../../css/n/nir1j8z8o.css';
import '../../css/b/bkl48cc0o.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="lrrigck8e"/><path class="nir1j8z8o"/><path class="bkl48cc0o"/></g>`,
		"fallback": "fmicon:ethereum-classic-etc",
	});
}

export default Component;
