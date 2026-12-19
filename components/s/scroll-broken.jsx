import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/d/d73v9gb5y.css';
import '../../css/y/yq2w8bbkz.css';
import '../../css/a/agopljb5k.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="d73v9gb5y"/><path class="yq2w8bbkz"/><path class="agopljb5k"/></g>`,
		"fallback": "fmicon:scroll-broken",
	});
}

export default Component;
