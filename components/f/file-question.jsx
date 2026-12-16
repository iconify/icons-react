import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/f/fw22vcbnw.css';
import '../../css/j/j0pz0qboe.css';
import '../../css/r/rbm41o1un.css';
import '../../css/e/exuh5jbxv.css';
import '../../css/e/e78k15v9f.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="fw22vcbnw"/><path class="j0pz0qboe wm-shine"/><path class="rbm41o1un wm-k"/><path class="exuh5jbxv wm-a"/><path class="e78k15v9f wm-deco"/></g>`,
		"fallback": "withicons-kawaii:file-question",
	});
}

export default Component;
