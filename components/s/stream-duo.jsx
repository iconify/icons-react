import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/u/upygahy5q.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/p/pmi3f2bes.css';
import '../../css/e/e9vju1obj.css';
import '../../css/b/b10q14v_h.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="secondary upygahy5q"/><g class="dt0cm9dhy primary"><path class="pmi3f2bes"/><path class="e9vju1obj"/><path class="b10q14v_h"/></g>`,
		"fallback": "iconaut:stream-duo",
	});
}

export default Component;
