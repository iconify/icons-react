import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/x8mmebswj.css';
import '../../css/f/f00cqtphf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="x8mmebswj"/><path class="f00cqtphf"/>`,
		"fallback": "pikaicons:home-simple-duo-solid",
	});
}

export default Component;
