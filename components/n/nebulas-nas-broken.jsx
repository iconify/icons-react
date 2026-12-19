import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/c/cbt_tpbtn.css';
import '../../css/g/gzul9vo4u.css';
import '../../css/f/fqq-bf3jy.css';
import '../../css/u/uhylgybmb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="cbt_tpbtn"/><path class="gzul9vo4u"/><path class="fqq-bf3jy"/><path class="uhylgybmb"/></g>`,
		"fallback": "fmicon:nebulas-nas-broken",
	});
}

export default Component;
