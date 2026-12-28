import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/o/ocjslmbta.css';
import '../../css/p/p_of1ybbz.css';
import '../../css/s/sxovvvvvb.css';
import '../../css/w/wp2sqvv-b.css';
import '../../css/i/il9y06b0o.css';
import '../../css/l/l5wqjv37b.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ocjslmbta"/><path class="p_of1ybbz"/><path class="sxovvvvvb"/><path class="wp2sqvv-b"/><path class="il9y06b0o"/><path class="l5wqjv37b"/>`,
		"fallback": "flag:cf-1x1",
	});
}

export default Component;
