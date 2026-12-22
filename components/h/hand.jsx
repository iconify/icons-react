import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/o/oqwa6ccwu.css';
import '../../css/m/m0tnexb9v.css';
import '../../css/f/flvyf9bix.css';
import '../../css/p/pv17gybuk.css';
import '../../css/t/tdfrj3b7q.css';
import '../../css/x/xrmhyf83u.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="oqwa6ccwu"/><path class="m0tnexb9v"/><path class="flvyf9bix"/><path class="pv17gybuk"/><path class="tdfrj3b7q"/><path class="xrmhyf83u"/></g>`,
		"fallback": "matita:hand",
	});
}

export default Component;
