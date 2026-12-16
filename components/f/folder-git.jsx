import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/c/csxpz2ako.css';
import '../../css/j/jjbgo0q1s.css';
import '../../css/w/wa3frmb5w.css';
import '../../css/s/sa-qvebsq.css';
import '../../css/r/rt9v9sb0t.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="csxpz2ako wm-k"/><path class="jjbgo0q1s wm-shine"/><path class="wa3frmb5w wm-shine"/><path class="sa-qvebsq wm-shine"/><path class="rt9v9sb0t wm-shine"/></g>`,
		"fallback": "withicons-lunar:folder-git",
	});
}

export default Component;
