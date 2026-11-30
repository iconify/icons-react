import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/u/urv-9cvcn.css';
import '../../css/g/golnp5b9e.css';
import '../../css/n/n73pbuwgr.css';
import '../../css/x/xbtzhdc8r.css';
import '../../css/r/rhstsgbkl.css';
import '../../css/w/wsm2i-wmd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="urv-9cvcn"/><path class="golnp5b9e"/><path class="n73pbuwgr"/><path class="xbtzhdc8r"/><path class="rhstsgbkl"/><path class="golnp5b9e"/><path class="n73pbuwgr"/><path class="wsm2i-wmd"/></g>`,
		"fallback": "kineticons:mail-search-duotone",
	});
}

export default Component;
