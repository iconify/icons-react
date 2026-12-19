import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/z/zggie-bju.css';
import '../../css/w/w-8ev8b8g.css';
import '../../css/y/yffbv8b8s.css';
import '../../css/r/rd4gb0y1p.css';
import '../../css/a/am3_w7nvp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="zggie-bju"/><path class="w-8ev8b8g"/><path class="yffbv8b8s"/><path class="rd4gb0y1p"/><path class="am3_w7nvp"/></g>`,
		"fallback": "fmicon:receipt-add-broken",
	});
}

export default Component;
