import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/f0ksxbcjg.css';
import '../../css/f/fa3ejgiac.css';
import '../../css/u/utegey_8u.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="f0ksxbcjg wm-k"/><path class="fa3ejgiac wm-k"/><path class="utegey_8u wm-k"/>`,
		"fallback": "withicons-bauhaus:hand-helping",
	});
}

export default Component;
