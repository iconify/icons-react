import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/q/qeie28zba.css';
import '../../css/j/jx8kkko1k.css';
import '../../css/n/nvjfdvces.css';
import '../../css/c/cc2ye4bvd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="qeie28zba wm-k"/><path class="jx8kkko1k wm-k"/><path class="nvjfdvces wm-k"/><path class="cc2ye4bvd wm-k"/>`,
		"fallback": "withicons-bauhaus:avatar-person-wheelchair",
	});
}

export default Component;
