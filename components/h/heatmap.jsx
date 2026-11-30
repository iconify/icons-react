import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/e/eozz8yb6f.css';
import '../../css/j/j28tnqfkg.css';
import '../../css/k/kjk4-r3qt.css';
import '../../css/e/e9crp2bbt.css';
import '../../css/e/e3476t5rj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="eozz8yb6f"/><path class="j28tnqfkg"/><path class="kjk4-r3qt"/><path class="e9crp2bbt"/><path class="e3476t5rj"/></g>`,
		"fallback": "kubai-line:heatmap",
	});
}

export default Component;
