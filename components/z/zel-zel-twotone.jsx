import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/n_cyjh5hd.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/r/r544b_drd.css';
import '../../css/y/ypdkz4bme.css';
import '../../css/z/zw958db8c.css';
import '../../css/e/ey-iqibqg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="n_cyjh5hd"><g class="n52mgrb1s"><path class="r544b_drd"/><path class="ypdkz4bme"/><path class="zw958db8c"/></g><path class="ey-iqibqg"/></g>`,
		"fallback": "fmicon:zel-zel-twotone",
	});
}

export default Component;
