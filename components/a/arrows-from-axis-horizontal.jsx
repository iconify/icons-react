import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/l/lxqdbpbzn.css';
import '../../css/o/oubuflt9z.css';
import '../../css/t/tgmt8jd9i.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="lxqdbpbzn"/><path class="oubuflt9z"/><path class="tgmt8jd9i"/></g>`,
		"fallback": "kubai-line:arrows-from-axis-horizontal",
	});
}

export default Component;
