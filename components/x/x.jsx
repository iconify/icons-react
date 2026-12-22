import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/b/bilgr2bxw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="bilgr2bxw"/>`,
		"fallback": "kubai-line:x",
	});
}

export default Component;
