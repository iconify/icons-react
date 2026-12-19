import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/d/dzm35u03a.css';
import '../../css/i/id0xiebyv.css';
import '../../css/a/aj3d9774k.css';
import '../../css/t/tng6p6b2k.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="dzm35u03a"/><path class="id0xiebyv"/><path class="aj3d9774k"/><path class="tng6p6b2k"/></g>`,
		"fallback": "fmicon:polyswarm-nct",
	});
}

export default Component;
