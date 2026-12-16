import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/r/ryox6dbnk.css';
import '../../css/r/rktpgcbyo.css';
import '../../css/z/zipd-3s_h.css';
import '../../css/u/ur9xeyfit.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ryox6dbnk wm-k"/><path class="rktpgcbyo wm-k"/><path class="wm-deco zipd-3s_h"/><path class="ur9xeyfit wm-s"/>`,
		"fallback": "withicons-bauhaus:champagne-toast",
	});
}

export default Component;
