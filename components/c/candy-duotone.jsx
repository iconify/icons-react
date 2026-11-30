import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/f/fb5pawbge.css';
import '../../css/e/e1xcd8bte.css';
import '../../css/b/b-29uvb2a.css';
import '../../css/o/o4g1s_bqx.css';
import '../../css/t/tolidqj4u.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="fb5pawbge"/><path class="e1xcd8bte"/><path class="b-29uvb2a"/><path class="o4g1s_bqx"/><path class="fb5pawbge"/><path class="tolidqj4u"/></g>`,
		"fallback": "kineticons:candy-duotone",
	});
}

export default Component;
