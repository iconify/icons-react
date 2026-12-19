import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/g/g-qygxciy.css';
import '../../css/b/bk4mul-jg.css';
import '../../css/u/u-m-3lbgd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="g-qygxciy"/><path class="bk4mul-jg"/><path class="u-m-3lbgd"/></g>`,
		"fallback": "fmicon:polkadot-dot-broken",
	});
}

export default Component;
