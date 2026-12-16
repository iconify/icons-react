import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/n1lsf0bnc.css';
import '../../css/h/hj2kqnujh.css';
import '../../css/j/jlxj9frzl.css';
import '../../css/x/xoopcexvl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="n1lsf0bnc"><path class="hj2kqnujh"/><path class="jlxj9frzl wm-a"/><path class="wm-s xoopcexvl"/></g>`,
		"fallback": "withicons:printer-check-solid",
	});
}

export default Component;
