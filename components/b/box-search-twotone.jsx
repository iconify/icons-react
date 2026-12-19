import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/s/s30ep7boz.css';
import '../../css/z/zlwqqkrze.css';
import '../../css/h/hv3bkub1w.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/g/g1pw2e9rl.css';
import '../../css/n/n6h2cm5ud.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="s30ep7boz"/><path class="zlwqqkrze"/><path class="hv3bkub1w"/><g class="n52mgrb1s"><path class="g1pw2e9rl"/><path class="n6h2cm5ud"/></g></g>`,
		"fallback": "fmicon:box-search-twotone",
	});
}

export default Component;
