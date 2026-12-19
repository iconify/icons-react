import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/z/zsx3jqgti.css';
import '../../css/j/jt7lqbbkn.css';
import '../../css/p/p89x2gbfy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="zsx3jqgti"/><path class="jt7lqbbkn"/><path class="p89x2gbfy"/></g>`,
		"fallback": "fmicon:buy-crypto-broken",
	});
}

export default Component;
