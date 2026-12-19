import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/l/l6i5gi66u.css';
import '../../css/m/mhuch2y1h.css';
import '../../css/u/uvukslrpe.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="l6i5gi66u"/><path class="mhuch2y1h"/><path class="uvukslrpe"/></g>`,
		"fallback": "fmicon:aave-aave-broken",
	});
}

export default Component;
