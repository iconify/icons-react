import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/j/jlxlqu90u.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/o/or_c0nbgk.css';
import '../../css/f/fsyc94bfl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="jlxlqu90u"/><g class="n52mgrb1s"><path class="or_c0nbgk"/><path class="fsyc94bfl"/></g></g>`,
		"fallback": "fmicon:trontron-trx-twotone",
	});
}

export default Component;
