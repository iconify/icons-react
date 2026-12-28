import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/e/erzf03bmv.css';
import '../../css/n/n4g7i2b9f.css';
import '../../css/q/qzb0iyxdc.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="erzf03bmv"/><path class="n4g7i2b9f"/><path class="qzb0iyxdc"/>`,
		"fallback": "flag:fo-1x1",
	});
}

export default Component;
