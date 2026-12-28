import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jqwm0spmi.css';
import '../../css/p/pcumq2tax.css';
import '../../css/o/om3nyiban.css';
import '../../css/i/iyhnuee4l.css';
import '../../css/a/a0md8qvls.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="jqwm0spmi"/><path class="pcumq2tax"/><path class="om3nyiban"/><circle class="iyhnuee4l"/><path class="a0md8qvls"/>`,
		"fallback": "flag:np-1x1",
	});
}

export default Component;
