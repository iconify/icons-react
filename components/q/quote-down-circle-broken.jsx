import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/l/lzgd4ck7u.css';
import '../../css/i/i8qv5acvc.css';
import '../../css/v/vg0q3gbwl.css';
import '../../css/y/yg8iqfbjv.css';
import '../../css/z/z-tmt_byv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="lzgd4ck7u"/><path class="i8qv5acvc"/><path class="vg0q3gbwl"/><path class="yg8iqfbjv"/><path class="z-tmt_byv"/></g>`,
		"fallback": "fmicon:quote-down-circle-broken",
	});
}

export default Component;
