import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/z/zgznnvbya.css';
import '../../css/s/s220l5byd.css';
import '../../css/j/j1hul1byp.css';
import '../../css/f/fpz_tv12f.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="zgznnvbya"/><path class="s220l5byd"/><path class="j1hul1byp"/><path class="fpz_tv12f"/></g>`,
		"fallback": "kubai-line:cloud-drizzle",
	});
}

export default Component;
