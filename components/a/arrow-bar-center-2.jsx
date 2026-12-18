import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/i/ik94a8xnl.css';
import '../../css/y/ykty6xbbc.css';
import '../../css/e/e75imqblt.css';
import '../../css/v/vywfbob2r.css';
import '../../css/l/lxqdbpbzn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ik94a8xnl"/><path class="ykty6xbbc"/><path class="e75imqblt"/><path class="vywfbob2r"/><path class="lxqdbpbzn"/></g>`,
		"fallback": "biskit:arrow-bar-center-2",
	});
}

export default Component;
