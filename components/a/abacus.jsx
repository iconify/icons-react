import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/c8isrwevn.css';
import '../../css/a/a32cnnbml.css';
import '../../css/d/d1emcj9db.css';
import '../../css/l/luevtxusz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="c8isrwevn wm-k"/><path class="a32cnnbml wm-k"/><path class="d1emcj9db wm-k"/><path class="luevtxusz wm-k"/>`,
		"fallback": "withicons-bauhaus:abacus",
	});
}

export default Component;
