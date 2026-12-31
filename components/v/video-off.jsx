import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/b/buim_pb5j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="buim_pb5j"/>`,
		"fallback": "codex:video-off",
	});
}

export default Component;
