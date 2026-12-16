import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/t7-974blp.css';
import '../../css/l/lgp_gnssh.css';
import '../../css/s/s5gaiifhl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="t7-974blp wm-k"/><path class="lgp_gnssh wm-k"/><path class="s5gaiifhl wm-k"/>`,
		"fallback": "withicons-bauhaus:sleigh",
	});
}

export default Component;
