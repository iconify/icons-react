import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/w/wibas2ihd.css';
import '../../css/d/dqjjsbcrt.css';
import '../../css/e/emx8vhb7c.css';
import '../../css/b/bk_8fzbzx.css';
import '../../css/p/p6xpoi_-n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="wibas2ihd"/><path class="dqjjsbcrt"/><path class="emx8vhb7c"/><path class="bk_8fzbzx"/><path class="p6xpoi_-n"/></g>`,
		"fallback": "fmicon:blend-2-broken",
	});
}

export default Component;
