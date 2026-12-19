import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/y/yfpcdpbak.css';
import '../../css/j/j1nczlbvz.css';
import '../../css/b/bo91m3z7t.css';
import '../../css/w/wbpiquaxw.css';
import '../../css/s/s52j3bcpv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="yfpcdpbak"/><path class="j1nczlbvz"/></g><path class="bo91m3z7t"/><path class="wbpiquaxw"/><path class="s52j3bcpv"/></g>`,
		"fallback": "fmicon:import-4-duotone",
	});
}

export default Component;
