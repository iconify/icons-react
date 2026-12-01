import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/yyic7t1aa.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="yyic7t1aa"/>`,
		"fallback": "tabler:select-filled",
	});
}

export default Component;
