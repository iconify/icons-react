import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/u/uq8efac4c.css';
import '../../css/v/vuwt7o5yj.css';
import '../../css/e/e8bu42bsf.css';
import '../../css/c/cp_ab8bvq.css';
import '../../css/o/o1tt50b3v.css';
import '../../css/v/vjc0jibin.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="uq8efac4c"/><path class="vuwt7o5yj"/><path class="e8bu42bsf wm-shine"/><path class="cp_ab8bvq wm-k"/><path class="o1tt50b3v wm-a"/><path class="vjc0jibin wm-deco"/></g>`,
		"fallback": "withicons-kawaii:telescope",
	});
}

export default Component;
