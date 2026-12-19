import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/m/mgyr7ibxh.css';
import '../../css/g/gor8febhn.css';
import '../../css/h/h-kmxoksz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="mgyr7ibxh"/><path class="gor8febhn"/><path class="h-kmxoksz"/></g>`,
		"fallback": "fmicon:video-broken",
	});
}

export default Component;
