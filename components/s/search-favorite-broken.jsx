import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/t/tbkv0bh8j.css';
import '../../css/o/ovxtspb2d.css';
import '../../css/y/yih_6o67i.css';
import '../../css/w/w9kh1ac4n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="tbkv0bh8j"/><path class="ovxtspb2d"/><path class="yih_6o67i"/><path class="w9kh1ac4n"/></g>`,
		"fallback": "fmicon:search-favorite-broken",
	});
}

export default Component;
