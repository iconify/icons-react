import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/ipq1z-bjh.css';
import '../../css/z/zqwur5xla.css';
import '../../css/g/gwxz1lori.css';
import '../../css/h/hlmxu9biy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ipq1z-bjh"><path class="zqwur5xla"/><path class="gwxz1lori"/><path class="hlmxu9biy"/></g>`,
		"fallback": "fmicon:finger-cricle-broken",
	});
}

export default Component;
