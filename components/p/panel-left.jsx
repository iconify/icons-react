import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/w/w62rbhb_i.css';
import '../../css/x/xprcc_b9o.css';
import '../../css/x/x0xcyt6jk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="w62rbhb_i wm-k"/><path class="wm-k xprcc_b9o"/><path class="wm-a x0xcyt6jk"/>`,
		"fallback": "withicons-bauhaus:panel-left",
	});
}

export default Component;
