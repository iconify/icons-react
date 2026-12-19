import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/b/bepcpjbpd.css';
import '../../css/d/d5e-z4m3w.css';
import '../../css/e/eo_j8ddrt.css';
import '../../css/f/ff94dq53l.css';
import '../../css/k/kbsnmnz8r.css';
import '../../css/m/mkr90y73s.css';
import '../../css/b/bipawlbtc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="bepcpjbpd"/><path class="d5e-z4m3w"/><path class="eo_j8ddrt"/><path class="ff94dq53l"/><path class="kbsnmnz8r"/><path class="mkr90y73s"/><path class="bipawlbtc"/></g>`,
		"fallback": "fmicon:setting-3-broken",
	});
}

export default Component;
