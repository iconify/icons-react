import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/r/rt5xu8bbf.css';
import '../../css/a/auzcxabld.css';
import '../../css/p/pfkjxcc-f.css';
import '../../css/m/mw092kb4t.css';
import '../../css/e/eqh-51n9p.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="rt5xu8bbf"/><path class="auzcxabld"/><path class="pfkjxcc-f"/><path class="mw092kb4t"/><path class="eqh-51n9p"/></g>`,
		"fallback": "matita:house-wifi",
	});
}

export default Component;
