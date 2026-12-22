import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/w/wna4-vwui.css';
import '../../css/u/usc5_s_3b.css';
import '../../css/n/nwurw6boe.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="wna4-vwui"/><path class="usc5_s_3b"/><path class="nwurw6boe"/></g>`,
		"fallback": "matita:battery-charging",
	});
}

export default Component;
