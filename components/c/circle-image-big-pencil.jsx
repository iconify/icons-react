import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/zfx6j51zc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="zfx6j51zc"/>`,
		"fallback": "qingicon:circle-image-big-pencil",
	});
}

export default Component;
