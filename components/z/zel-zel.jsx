import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/n_cyjh5hd.css';
import '../../css/d/dkan-ybic.css';
import '../../css/m/mkc0054dc.css';
import '../../css/c/c_ng-9b-r.css';
import '../../css/e/ey-iqibqg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="n_cyjh5hd"><path class="dkan-ybic"/><path class="mkc0054dc"/><path class="c_ng-9b-r"/><path class="ey-iqibqg"/></g>`,
		"fallback": "fmicon:zel-zel",
	});
}

export default Component;
