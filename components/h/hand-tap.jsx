import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/m/mqeky7fjb.css';
import '../../css/u/ufi53eb3t.css';
import '../../css/p/phvpaebqk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="mqeky7fjb"/><path class="ufi53eb3t"/><path class="phvpaebqk"/></g>`,
		"fallback": "kubai-line:hand-tap",
	});
}

export default Component;
