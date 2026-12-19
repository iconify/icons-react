import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/z/zhs66acgm.css';
import '../../css/e/ecv3xmb4a.css';
import '../../css/d/deb93xm-e.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="zhs66acgm"/><path class="ecv3xmb4a"/><path class="deb93xm-e"/></g>`,
		"fallback": "fmicon:slider-vertical-2-broken",
	});
}

export default Component;
