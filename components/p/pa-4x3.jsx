import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/y5vgbcb_s.css';
import '../../css/k/krqznendx.css';
import '../../css/y/yxct1-b9z.css';
import '../../css/m/mq43vxqho.css';
import '../../css/g/gww9uib_b.css';

const viewBox = {"width":640,"height":480};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="y5vgbcb_s"/><path class="krqznendx"/><path class="yxct1-b9z"/><path class="mq43vxqho"/><path class="gww9uib_b"/>`,
		"fallback": "flag:pa-4x3",
	});
}

export default Component;
