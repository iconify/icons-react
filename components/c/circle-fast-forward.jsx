import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/q/qsc5b6jii.css';
import '../../css/u/upd-pnu7j.css';
import '../../css/j/j-h9-dbpo.css';
import '../../css/i/ibr86e3kh.css';
import '../../css/c/cehkw9bqu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><mask id="SVGdhL1hbQT" width="36" height="36" x="-6" y="-6" maskUnits="userSpaceOnUse"><rect class="qsc5b6jii"/><path transform="matrix(.5 0 0 .5 6 6)" class="upd-pnu7j"/></mask></defs><g mask="url(#SVGdhL1hbQT)"><path class="j-h9-dbpo"/></g><g mask="url(#SVGdhL1hbQT)"><path transform="matrix(.5 0 0 .5 6 6)" class="ibr86e3kh"/></g><path transform="matrix(.5 0 0 .5 6 6)" class="cehkw9bqu"/></g>`,
		"fallback": "kubai-line:circle-fast-forward",
	});
}

export default Component;
