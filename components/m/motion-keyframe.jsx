import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/iru_0q87v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="iru_0q87v"/>`,
		"fallback": "qingicon:motion-keyframe",
	});
}

export default Component;
