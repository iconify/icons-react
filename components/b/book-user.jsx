import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/l/lrsgfny_m.css';
import '../../css/z/z4zhbuoct.css';
import '../../css/h/h5q9-ccuy.css';
import '../../css/j/ju69r3q6w.css';
import '../../css/x/x799egirn.css';
import '../../css/r/rdvkcxbxb.css';
import '../../css/e/e6nk_6a-c.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="lrsgfny_m"/><path class="z4zhbuoct"/><path class="h5q9-ccuy"/><path class="ju69r3q6w"/><path class="x799egirn"/><path class="rdvkcxbxb"/><path class="e6nk_6a-c"/></g>`,
		"fallback": "matita:book-user",
	});
}

export default Component;
