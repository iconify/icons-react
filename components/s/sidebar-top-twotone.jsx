import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/r/rsn-0ac0q.css';
import '../../css/s/sk2oiu5it.css';
import '../../css/b/b3rek7bnm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="rsn-0ac0q"/><path class="sk2oiu5it"/><path class="b3rek7bnm"/></g>`,
		"fallback": "fmicon:sidebar-top-twotone",
	});
}

export default Component;
