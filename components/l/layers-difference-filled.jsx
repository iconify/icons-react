import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jxrxvg4_s.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="jxrxvg4_s"/>`,
		"fallback": "tabler:layers-difference-filled",
	});
}

export default Component;
