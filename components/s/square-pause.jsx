import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/e/eozz8yb6f.css';
import '../../css/p/pf6geuozi.css';
import '../../css/r/rcuvcnb_t.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="eozz8yb6f"/><path transform="matrix(.5 0 0 .5 6 6)" class="pf6geuozi"/><path transform="matrix(.5 0 0 .5 6 6)" class="rcuvcnb_t"/></g>`,
		"fallback": "kubai-line:square-pause",
	});
}

export default Component;
