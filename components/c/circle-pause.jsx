import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/j-h9-dbpo.css';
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
		"content": `<g class="ft5dv1b6b"><path class="j-h9-dbpo"/><path transform="matrix(.5 0 0 .5 6 6)" class="pf6geuozi"/><path transform="matrix(.5 0 0 .5 6 6)" class="rcuvcnb_t"/></g>`,
		"fallback": "kubai-line:circle-pause",
	});
}

export default Component;
