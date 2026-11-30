import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/a/ad68mcbhs.css';
import '../../css/u/uxatdibyf.css';
import '../../css/w/wbzgiwbki.css';
import '../../css/e/ert_ztnnz.css';
import '../../css/h/hsf3a8bxx.css';
import '../../css/m/m-pv7yp7b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="ad68mcbhs"/><path class="uxatdibyf"/><path class="wbzgiwbki"/><path class="ert_ztnnz"/><path class="hsf3a8bxx"/><path class="m-pv7yp7b"/></g>`,
		"fallback": "kineticons:divide-duotone",
	});
}

export default Component;
