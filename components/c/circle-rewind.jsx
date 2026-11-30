import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/q/qsc5b6jii.css';
import '../../css/u/ucc3i8bvw.css';
import '../../css/j/j-h9-dbpo.css';
import '../../css/e/e23o2qcmt.css';
import '../../css/m/mq_2oebca.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><mask id="SVGI5qFrdXf" width="36" height="36" x="-6" y="-6" maskUnits="userSpaceOnUse"><rect class="qsc5b6jii"/><path transform="matrix(.5 0 0 .5 6 6)" class="ucc3i8bvw"/></mask></defs><g mask="url(#SVGI5qFrdXf)"><path class="j-h9-dbpo"/></g><g mask="url(#SVGI5qFrdXf)"><path transform="matrix(.5 0 0 .5 6 6)" class="e23o2qcmt"/></g><path transform="matrix(.5 0 0 .5 6 6)" class="mq_2oebca"/></g>`,
		"fallback": "kubai-line:circle-rewind",
	});
}

export default Component;
