import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/r/rdtn29k2f.css';
import '../../css/f/fmy6iebug.css';
import '../../css/l/lyg3ibcbj.css';
import '../../css/f/foipgeybq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="rdtn29k2f wm-k"/><path class="fmy6iebug wm-k"/><path class="lyg3ibcbj wm-k"/><path class="foipgeybq wm-s"/>`,
		"fallback": "withicons-bauhaus:bug-off",
	});
}

export default Component;
