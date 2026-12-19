import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/z/zcozpl5td.css';
import '../../css/k/kdb4z6b9l.css';
import '../../css/t/tpwp8ag3k.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="zcozpl5td"/><path class="kdb4z6b9l"/><path class="tpwp8ag3k"/></g>`,
		"fallback": "fmicon:layer-broken",
	});
}

export default Component;
