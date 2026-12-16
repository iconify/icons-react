import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/e/e_8hkjmvj.css';
import '../../css/j/j2-m6pbrx.css';
import '../../css/f/f60f-lbbj.css';
import '../../css/g/gymwktbjw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="e_8hkjmvj wm-k"/><path class="j2-m6pbrx wm-k"/><path class="f60f-lbbj wm-k"/><path class="gymwktbjw wm-a"/>`,
		"fallback": "withicons-bauhaus:christmas-tree",
	});
}

export default Component;
