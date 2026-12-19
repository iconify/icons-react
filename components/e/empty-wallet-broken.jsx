import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/e/ebqa-cb5l.css';
import '../../css/w/wyu5t6bms.css';
import '../../css/i/iauj7oj8d.css';
import '../../css/l/lblxk3kne.css';
import '../../css/v/vg9otabsr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ebqa-cb5l"/><path class="wyu5t6bms"/><path class="iauj7oj8d"/><path class="lblxk3kne"/><path class="vg9otabsr"/></g>`,
		"fallback": "fmicon:empty-wallet-broken",
	});
}

export default Component;
