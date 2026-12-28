import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/e/erzf03bmv.css';
import '../../css/p/pk0d39btw.css';
import '../../css/y/yzh0nbbhl.css';
import '../../css/g/gbm1n7gmv.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="erzf03bmv"/><path class="pk0d39btw"/><path class="yzh0nbbhl"/><path class="gbm1n7gmv"/>`,
		"fallback": "flag:cl-1x1",
	});
}

export default Component;
