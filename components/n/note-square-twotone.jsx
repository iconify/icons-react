import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/p/pglv0okqw.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/h/hbbw82bjq.css';
import '../../css/f/f9_qn3bxv.css';
import '../../css/p/pxgsmzblz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="pglv0okqw"/><g class="n52mgrb1s"><path class="hbbw82bjq"/><path class="f9_qn3bxv"/><path class="pxgsmzblz"/></g></g>`,
		"fallback": "fmicon:note-square-twotone",
	});
}

export default Component;
