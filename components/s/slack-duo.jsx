import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/r/ri5x1mbmc.css';
import '../../css/o/owms0752w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ri5x1mbmc secondary"/><path class="owms0752w primary"/>`,
		"fallback": "iconaut:slack-duo",
	});
}

export default Component;
