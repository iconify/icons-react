import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/zix80_7tt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="zix80_7tt"/>`,
		"fallback": "kineticons:git-logo-filled",
	});
}

export default Component;
