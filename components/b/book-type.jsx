import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/n/nkhp61bbn.css';
import '../../css/b/b58isb55w.css';
import '../../css/y/y8oec2o9p.css';
import '../../css/o/ot8yzyb7e.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="nkhp61bbn"/><path class="b58isb55w"/><path class="y8oec2o9p"/><path class="ot8yzyb7e"/></g>`,
		"fallback": "kineticons:book-type",
	});
}

export default Component;
