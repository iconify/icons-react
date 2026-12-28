import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/e/erzf03bmv.css';
import '../../css/w/wvppcgj3a.css';
import '../../css/d/duv5n4bgf.css';
import '../../css/q/qxa4y8-jh.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="erzf03bmv"/><path class="wvppcgj3a"/><path class="duv5n4bgf"/><path class="qxa4y8-jh"/>`,
		"fallback": "flag:gg-1x1",
	});
}

export default Component;
