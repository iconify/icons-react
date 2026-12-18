import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/z/z-w4j_b7f.css';
import '../../css/g/gmx7oq6qe.css';
import '../../css/n/nrqt1ebxd.css';
import '../../css/e/eban8ibqc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="z-w4j_b7f"/><path class="gmx7oq6qe"/><path class="nrqt1ebxd"/><path class="eban8ibqc"/></g>`,
		"fallback": "biskit:note-remove",
	});
}

export default Component;
