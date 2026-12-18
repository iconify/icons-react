import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/u/utcu5jylg.css';
import '../../css/o/ow23ko91x.css';
import '../../css/l/lvgkwfbvy.css';
import '../../css/a/a_zfi0byx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="utcu5jylg"/><path class="ow23ko91x"/><path class="lvgkwfbvy"/><path class="a_zfi0byx"/></g>`,
		"fallback": "kubai-line:footprints",
	});
}

export default Component;
